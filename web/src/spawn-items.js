import { featured, landing } from './atlas.js';
import { shadowMesh } from './actor-mesh.js';
import { createCannon } from './cannon.js';
import { spawnModels } from './spawn-models.js';

// Fields in the native Pose in web/engine/campus.c.
export const poseField = { airborne: 77, capTime: 88, wingAngle: 89, riding: 90, inCannon: 91, faceYaw: 92,
  facePitch: 93, hitbox: 94, velocityY: 95, attacking: 96, mipsState: 97, mipsRelease: 98, jumping: 101,
  cannonReady: 102, cannonOffset: 103, cannonYaw: 106, cannonPitch: 107, cannonVisible: 108,
  towerDanceFrame: 109, length: 110 };

export async function createSpawnItems(ctx, data, head, engine, origin, units, notify) {
  const T = ctx.THREE;
  const models = await spawnModels(T, data, head);
  const { box, cap, koopa, shell, animateKoopa, flap } = models;
  const [sx, sz, yaw] = landing(ctx, featured[0]);
  const forward = new T.Vector3(Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new T.Vector3(Math.cos(yaw), 0, Math.sin(yaw));
  const ground = (x, z) => ctx.collide.groundAt(x, z, ctx.heightAt(x, z) + 1.4);
  function slot(side) {
    const x = sx + forward.x * 7 + right.x * side, z = sz + forward.z * 7 + right.z * side;
    return new T.Vector3(x, ground(x, z), z);
  }
  const left = slot(-3), center = slot(0), home = slot(3);
  const group = new T.Group(), cannon = createCannon(ctx, center, yaw, models, engine, origin, units);
  group.name = 'Spawn items';
  box.name = 'Wing Cap box';
  cap.name = 'Wing Cap';
  shell.name = 'Koopa shell';
  group.add(box, cap, cannon.root, koopa, shell);
  ctx.scene.add(group);
  const boxScale = 2.25 / units, boxHalf = 25.5 * boxScale;
  box.position.copy(left);
  box.position.y += 1.95;
  box.rotation.y = -yaw;
  cap.scale.setScalar(0.25 / units);
  shell.scale.setScalar(1 / units);
  animateKoopa('idle', 0, false);
  const bounds = new T.Box3().setFromObject(koopa, true);
  const koopaHeight = 1.35;
  koopa.scale.setScalar(koopaHeight / (bounds.max.y - bounds.min.y));
  const feetOffset = -bounds.min.y * koopa.scale.y;
  const [boxShadow, koopaShadow] = [left, home].map((at) => {
    const shadow = shadowMesh(T);
    shadow.position.copy(at);
    shadow.position.y += 0.035;
    group.add(shadow);
    return shadow;
  });
  const player = new T.Vector3();
  const idleKoopaYaw = -yaw - 1.45;
  let boxAge, capAge, koopaAge, koopaState, relax, ticks;

  function reset() {
    boxAge = capAge = -1;
    koopaAge = relax = ticks = 0;
    koopaState = 'shelled';
    box.scale.setScalar(boxScale);
    box.visible = true;
    cap.visible = shell.visible = false;
    koopa.position.copy(home);
    koopa.position.y += feetOffset;
    koopa.rotation.y = idleKoopaYaw;
    animateKoopa('idle', 0, false);
    cannon.reset();
    boxShadow.visible = true;
  }
  reset();

  function near(at, radius) {
    return Math.hypot(player.x - at.x, player.z - at.z) < radius;
  }

  function updateBox(prevY, now) {
    if (boxAge < 0) {
      const bottom = box.position.y, top = bottom + boxHalf * 2;
      const close = Math.abs(player.x - left.x) < boxHalf + 0.32 && Math.abs(player.z - left.z) < boxHalf + 0.32;
      const headY = player.y + now[poseField.hitbox] / units;
      const bump = close && player.y > prevY && prevY < bottom &&
        prevY + now[poseField.hitbox] / units <= bottom + 0.1 && headY >= bottom;
      const strike = now[poseField.attacking] && near(left, boxHalf + 0.65) &&
        player.y < top + 0.2 && headY > bottom - 0.2;
      if (bump || strike) {
        boxAge = 0;
        engine._campus_open_box(bump ? 1 : 0);
      }
    } else if (++boxAge < 8) {
      const pulse = Math.sin(boxAge * Math.PI / 8);
      box.scale.set(boxScale * (1 + 0.28 * pulse), boxScale * (1 - 0.24 * pulse), boxScale * (1 + 0.28 * pulse));
    } else if (boxAge === 8) {
      box.visible = false;
      capAge = 0;
    } else if (boxAge >= 300) {
      boxAge = -1;
      box.scale.setScalar(boxScale);
      box.visible = true;
    }
    if (capAge >= 0) {
      const t = ++capAge / 30;
      cap.visible = capAge <= 300 || capAge % 2 === 0;
      cap.position.copy(left);
      cap.position.y = Math.max(left.y + 0.35 + Math.sin(t * 3) * 0.09,
        box.position.y + 0.7 + 4.5 * t - 6.5 * t * t);
      cap.rotation.y = t * 2.0;
      if (capAge >= 340) {
        cap.visible = false;
        capAge = -1;
      } else if (capAge > 10 && near(cap.position, 0.94) && player.y < cap.position.y + 0.6 &&
          player.y + now[poseField.hitbox] / units >= cap.position.y) {
        engine._campus_wing_cap();
        cap.visible = false;
        capAge = -1;
        notify('Wing Cap! Triple-jump or launch from the cannon to fly.');
      }
    }
    boxShadow.visible = box.visible || cap.visible;
  }

  function updateKoopa(prevY, now) {
    const bare = koopaState !== 'shelled';
    const phase = ticks % 240, strolling = phase >= 100;
    const progress = strolling ? (phase - 100) * 2 * Math.PI / 140 : 0;
    const pivot = bare ? Math.min(++koopaAge / 32, 1) : 0;
    const dx = bare ? 2.5 * pivot : 0.35 * Math.sin(progress);
    const dz = bare ? 1.2 * pivot : 0.24 * (1 - Math.cos(progress));
    koopa.position.copy(home).addScaledVector(right, dx).addScaledVector(forward, dz);
    const h = ground(koopa.position.x, koopa.position.z);
    koopa.position.y = h + feetOffset;
    koopa.rotation.y = bare ? Math.PI / 2 - yaw + 0.45 : idleKoopaYaw + 0.4 * Math.sin(progress);
    animateKoopa(bare ? (pivot < 1 ? 'run' : 'idle') : strolling ? 'walk' : 'idle', ticks, bare);
    koopaShadow.position.set(koopa.position.x, h + 0.035, koopa.position.z);
    const top = h + koopaHeight * 0.87;
    if (!bare && near(koopa.position, 1.05) && prevY >= top - 0.08 && player.y <= top &&
        player.y < prevY && now[poseField.velocityY] <= 0) {
      engine._campus_stomp_koopa((top - origin.y) * units);
      shell.position.set(koopa.position.x, h + 0.02, koopa.position.z);
      shell.visible = true;
      koopaState = 'loose';
      koopaAge = 0;
      notify('Jump onto the loose shell or run into it to ride.');
    } else if (koopaState === 'loose') {
      shell.rotation.y += 0.1;
      if (koopaAge > 4 && near(shell.position, 1.02) && player.y >= shell.position.y - 0.35 &&
          player.y <= shell.position.y + 0.55 && now[poseField.velocityY] <= 0) {
        engine._campus_ride_shell();
        koopaState = 'mounted';
        notify('Riding shell! Jump to hop. Crouch on the ground to dismount.');
      }
    }
  }

  function step(previous, now) {
    ticks++;
    player.set(origin.x + now[0] / units, origin.y + now[1] / units, origin.z + now[2] / units);
    const prevY = origin.y + previous[1] / units;
    cannon.step(now[poseField.inCannon], previous[poseField.inCannon]);
    if (koopaState === 'mounted' && !now[poseField.riding]) {
      shell.visible = false;
      koopaState = 'returning';
      relax = 120;
    }
    if (koopaState === 'returning' && --relax <= 0) koopaState = 'shelled';
    const nearby = !ctx.inside && near(center, 100);
    group.visible = !ctx.inside;
    if (nearby) {
      updateBox(prevY, now);
      updateKoopa(prevY, now);
    }
  }
  return {
    reset, step, cannonCamera: cannon.camera, cutsSurface: cannon.cutsSurface,
    resolveWalls(point, radius, feetY) {
      cannon.resolveWall(point, radius, feetY);
      if (ctx.inside || koopaState !== 'shelled') return;
      const floorY = koopa.position.y - feetOffset;
      if (point.y < floorY || point.y > floorY + koopaHeight * 0.77) return;
      const dx = point.x - koopa.position.x, dz = point.z - koopa.position.z;
      const width = radius + 0.25, distance = Math.hypot(dx, dz);
      if (distance >= width) return;
      point.x = koopa.position.x + width * (distance ? dx / distance : -forward.x);
      point.z = koopa.position.z + width * (distance ? dz / distance : -forward.z);
    },
    floor(x, z, query, groundHeight) {
      const top = box.position.y + 2 * boxHalf;
      return !ctx.inside && boxAge < 0 && Math.abs(x - left.x) <= boxHalf && Math.abs(z - left.z) <= boxHalf &&
        query >= top && top > groundHeight ? top : cannon.floor(x, z, groundHeight);
    },
    render(previous, now, t, position, yaw) {
      cannon.render(previous, now, t, poseField);
      flap(now[poseField.wingAngle]);
      if (now[poseField.riding]) {
        shell.visible = true;
        shell.position.copy(position);
        shell.rotation.y = yaw;
      }
    },
  };
}
