export function actorGeometry(T, vertices, width = 32, height = 32) {
  const positions = [], normals = [], uv = [];
  for (let i = 0; i < vertices.length; i += 8) {
    positions.push(vertices[i], vertices[i + 1], vertices[i + 2]);
    normals.push(vertices[i + 5] / 127, vertices[i + 6] / 127, vertices[i + 7] / 127);
    uv.push((vertices[i + 3] / 32 + 0.5) / width, (vertices[i + 4] / 32 + 0.5) / height);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  return geometry;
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
