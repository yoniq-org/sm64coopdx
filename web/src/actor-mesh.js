export function actorGeometry(T, vertices, width = 32, height = 32, vertexColors = false) {
  const positions = [], shading = [], uv = [];
  const color = new T.Color();
  for (let i = 0; i < vertices.length; i += 8) {
    positions.push(vertices[i], vertices[i + 1], vertices[i + 2]);
    const r = vertices[i + 5], g = vertices[i + 6], b = vertices[i + 7];
    if (vertexColors) {
      // Without Fast3D lighting, these same three bytes are unsigned RGB.
      color.setRGB((r & 255) / 255, (g & 255) / 255, (b & 255) / 255, T.SRGBColorSpace);
      shading.push(color.r, color.g, color.b);
    } else shading.push(r / 127, g / 127, b / 127);
    uv.push((vertices[i + 3] / 32 + 0.5) / width, (vertices[i + 4] / 32 + 0.5) / height);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute(vertexColors ? 'color' : 'normal', new T.Float32BufferAttribute(shading, 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  return geometry;
}

export async function actorMeshes(T, data, directory, vertexColors = false) {
  const textures = new Map();
  const loader = new T.TextureLoader();
  await Promise.all(Object.entries(data.textures).map(async ([file, [, , clampS, clampT]]) => {
    const texture = await loader.loadAsync('/generated/mario/' + directory + '/' + file);
    texture.flipY = false;
    texture.colorSpace = T.SRGBColorSpace;
    texture.wrapS = clampS ? T.ClampToEdgeWrapping : T.RepeatWrapping;
    texture.wrapT = clampT ? T.ClampToEdgeWrapping : T.RepeatWrapping;
    textures.set(file, texture);
  }));
  return (name) => {
    const group = new T.Group();
    group.name = name;
    for (const part of data.meshes[name]) {
      const [width, height] = data.textures[part.texture] || [32, 32];
      const color = new T.Color();
      const colored = vertexColors || !!part.vertexColors;
      if (!colored) color.setRGB(...part.rgb.map((value) => value / 255), T.SRGBColorSpace);
      const unlit = part.unlit || name === 'wing';
      const Material = unlit ? T.MeshBasicMaterial : T.MeshLambertMaterial;
      const material = new Material({ color, map: textures.get(part.texture) || null, vertexColors: colored });
      if (vertexColors) material.toneMapped = false;
      else if (unlit) {
        material.side = T.DoubleSide;
        material.alphaTest = 0.45;
      } else if (part.decal && material.map) setDecal(material);
      if (part.cutout) material.alphaTest = 0.45;
      group.add(new T.Mesh(actorGeometry(T, part.vertices, width, height, colored), material));
    }
    return group;
  };
}

export function poseJoints(joints, frame) {
  const angle = Math.PI / 32768;
  joints[0].position.fromArray(frame);
  for (let i = 0; i < joints.length; i++) {
    const j = 3 + i * 3;
    joints[i].rotation.set(frame[j] * angle, frame[j + 1] * angle, frame[j + 2] * angle, 'ZYX');
  }
}

export function setDecal(material) {
  // Fast3D's DECAL combiner blends opaque texels onto the lit surface colour.
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      'vec4 decal = texture2D(map, vMapUv); diffuseColor.rgb = mix(diffuseColor.rgb, decal.rgb, decal.a);',
    );
  };
}

export function shadowMesh(T) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const paint = canvas.getContext('2d');
  const gradient = paint.createRadialGradient(32, 32, 3, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(20,24,33,.46)');
  gradient.addColorStop(0.56, 'rgba(20,24,33,.32)');
  gradient.addColorStop(1, 'rgba(20,24,33,0)');
  paint.fillStyle = gradient;
  paint.fillRect(0, 0, 64, 64);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1.45, 1.45),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.renderOrder = 2;
  return shadow;
}
