import * as THREE from "three";

export function computePoints({ p1, p2, r, lumber1, lumber2 }) {
  const dir = new THREE.Vector2().subVectors(p2, p1).normalize();
  const normal = new THREE.Vector2(-dir.y, dir.x);

  // punkty słupów (góra)
  const p8 = p1.clone();
  const p9 = p1.clone().add(new THREE.Vector2(0, -lumber1.y));

  const p2u = p2.clone();
  const p3 = p2.clone().add(new THREE.Vector2(0, -lumber1.y));

  // zewnętrzne krawędzie słupów
  const p6 = p8.clone().add(new THREE.Vector2(-lumber1.x, 0));
  const p7 = p9.clone().add(new THREE.Vector2(-lumber1.x, 0));

  const p5 = p2u.clone().add(new THREE.Vector2(lumber1.x, 0));
  const p4 = p3.clone().add(new THREE.Vector2(lumber1.x, 0));

  // krokiew – dół
  const p10 = p2u.clone().add(normal.clone().multiplyScalar(-lumber2.y));

  return {
    p1,
    p2: p2u,
    p3,
    p4,
    p5,
    p6,
    p7,
    p8,
    p9,
    p10,
  };
}
