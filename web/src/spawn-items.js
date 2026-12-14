import { featured, landing } from './atlas.js';
import { shadowMesh } from './actor-mesh.js';
import { spawnModels } from './spawn-models.js';

// Fields appended to the native Pose in web/engine/campus.c.
export const poseField = { capTime: 88, wingAngle: 89, riding: 90, inCannon: 91, faceYaw: 92,
  facePitch: 93, hitbox: 94, velocityY: 95, attacking: 96, length: 97 };
const angle = Math.PI / 32768;

export async function createSpawnItems(ctx, data, head, engine, origin, units, notify) {
  const T = ctx.THREE;
  const { box, cap, cannonBase, cannonBarrel, koopa, shell, animateKoopa, flap } = await spawnModels(T, data, head);
  const [sx, sz, yaw] = landing(ctx, featured[0]);
  const forward = new T.Vector3(Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new T.Vector3(Math.cos(yaw), 0, Math.sin(yaw));
  const ground = (x, z) => ctx.collide.groundAt(x, z, ctx.heightAt(x, z) + 1.4);
  function slot(side) {
    const x = sx + forward.x * 7 + right.x * side, z = sz + forward.z * 7 + right.z * side;
    return new T.Vector3(x, ground(x, z), z);
  }
  const left = slot(-3), center = slot(0), home = slot(3);
  const group = new T.Group(), cannon = new T.Group();
  group.name = 'Spawn items';
  box.name = 'Wing Cap box';
  cap.name = 'Wing Cap';
  cannon.name = 'Cannon';
  shell.name = 'Koopa shell';
  group.add(box, cap, cannon, koopa, shell);
  ctx.scene.add(group);
  const boxScale = 2.25 / units, boxHalf = 25.5 * boxScale;
  box.position.copy(left);
  box.position.y += 1.95;
  box.rotation.y = -yaw;
  cap.scale.setScalar(0.25 / units);
  cannon.add(cannonBase, cannonBarrel);
  cannon.scale.setScalar(0.87 / units);
  cannon.position.copy(center);
  cannon.position.y += cannon.scale.y * 101;
  shell.scale.setScalar(1 / units);
  animateKoopa('idle', 0, false);
  const bounds = new T.Box3().setFromObject(koopa, true);
  const koopaHeight = 1.35;
  koopa.scale.setScalar(koopaHeight / (bounds.max.y - bounds.min.y));
  const feetOffset = -bounds.min.y * koopa.scale.y;
  const shadows = [left, center, home].map((at, i) => {
    const shadow = shadowMesh(T);
    shadow.position.copy(at);
    shadow.position.y += 0.035;
    shadow.scale.setScalar(i === 1 ? 1.6 : 1);
    group.add(shadow);
    return shadow;
  });
  const player = new T.Vector3();
  const idleCannonYaw = 0.55 - yaw, idleBarrelAngle = 0.90;
  const idleKoopaYaw = -yaw - 1.45;
  let boxAge, capAge, koopaAge, koopaState, relax, ticks, cannonDelay;

  function reset() {
    boxAge = capAge = -1;
    koopaAge = relax = ticks = cannonDelay = 0;
    koopaState = 'shelled';
    box.scale.setScalar(boxScale);
    box.visible = cannon.visible = true;
    cap.visible = shell.visible = false;
    koopa.position.copy(home);
    koopa.position.y += feetOffset;
    koopa.rotation.y = idleKoopaYaw;
    animateKoopa('idle', 0, false);
    // The idle barrel is seen in profile from spawn. The aiming camera faces out across campus.
    cannon.rotation.y = idleCannonYaw;
    cannonBarrel.rotation.x = idleBarrelAngle;
    shadows[0].visible = true;
  }
  reset();

  function near(at, radius) {
    return Math.hypot(player.x - at.x, player.z - at.z) < radius;
  }
  function canEnter(radius) {
    return !ctx.inside && !cannonDelay && near(center, radius) &&
      player.y >= center.y - 0.65 && player.y <= cannon.position.y + 1.15;
  }
  function enter() {
    if (!canEnter(2.45)) return;
    engine._campus_enter_cannon((center.x - origin.x) * units, (cannon.position.y - origin.y) * units,
      (center.z - origin.z) * units, Math.round((Math.PI - yaw) / angle));
    cannonDelay = 24;
  }
  const enterPrompt = { label: 'Enter cannon', use: enter };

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
    shadows[0].visible = box.visible || cap.visible;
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
    shadows[2].position.set(koopa.position.x, h + 0.035, koopa.position.z);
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
    if (cannonDelay) cannonDelay--;
    player.set(origin.x + now[0] / units, origin.y + now[1] / units, origin.z + now[2] / units);
    const prevY = origin.y + previous[1] / units;
    if (previous[poseField.inCannon] && !now[poseField.inCannon]) cannonDelay = 42;
    if (koopaState === 'mounted' && !now[poseField.riding]) {
      shell.visible = false;
      koopaState = 'returning';
      relax = 120;
    }
    if (koopaState === 'returning' && --relax <= 0) koopaState = 'shelled';
    const nearby = !ctx.inside && near(center, 100);
    group.visible = !ctx.inside;
    cannon.visible = !now[poseField.inCannon];
    if (now[poseField.inCannon]) {
      cannon.rotation.y = now[poseField.faceYaw] * angle;
      cannonBarrel.rotation.x = Math.PI / 2 - now[poseField.facePitch] * angle;
    } else if (cannonDelay < 24 && nearby) {
      const turn = idleCannonYaw - cannon.rotation.y;
      cannon.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * 0.12;
      cannonBarrel.rotation.x += (idleBarrelAngle - cannonBarrel.rotation.x) * 0.12;
    }
    if (nearby) {
      updateBox(prevY, now);
      updateKoopa(prevY, now);
      if (!now[poseField.inCannon] && !now[poseField.riding] && canEnter(0.9)) enter();
    }
  }
  return {
    reset, step,
    resolveKoopa(point, radius) {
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
        query >= top && top > groundHeight ? top : groundHeight;
    },
    render(now, position, yaw) {
      flap(now[poseField.wingAngle]);
      if (now[poseField.riding]) {
        shell.visible = true;
        shell.position.copy(position);
        shell.rotation.y = yaw;
      }
    },
    interaction(now) {
      return !now[poseField.inCannon] && !now[poseField.riding] && canEnter(2.45) ? enterPrompt : null;
    },
  };
}
