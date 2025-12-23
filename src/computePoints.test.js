import * as THREE from "three";
import { computePoints } from "./computePoints";

function expectVector(vec, x, y) {
  expect(vec.x).toBeCloseTo(x, 1);
  expect(vec.y).toBeCloseTo(y, 1);
}

describe("computePoints – Z1", () => {
  const input = {
    p1: new THREE.Vector2(0, 0),
    p2: new THREE.Vector2(238, 33.4),
    r: 10,
    lumber1: { x: 4.5, y: 9.5 },
    lumber2: { x: 10, y: 10 },
  };

  const result = computePoints(input);

  test("p1", () => {
    expectVector(result.p1, 0.0, 0.0);
  });

  test("p2", () => {
    expectVector(result.p2, 238.0, 33.4);
  });

  test("p3", () => {
    expectVector(result.p3, 238.0, 23.9);
  });

  test("p4", () => {
    expectVector(result.p4, 242.5, 23.9);
  });

  test("p5", () => {
    expectVector(result.p5, 242.5, 33.4);
  });

  test("p6", () => {
    expectVector(result.p6, -4.5, 0.0);
  });

  test("p7", () => {
    expectVector(result.p7, -4.5, -9.5);
  });

  test("p8", () => {
    expectVector(result.p8, 0.0, 0.0);
  });

  test("p9", () => {
    expectVector(result.p9, 0.0, -9.5);
  });

  test("p10", () => {
    expectVector(result.p10, 239.4, 23.5);
  });
});

describe("computePoints – Z2", () => {
  const input = {
    p1: new THREE.Vector2(32, 10),
    p2: new THREE.Vector2(366, 68.9),
    r: 0,
    lumber1: { x: 4.5, y: 9.5 },
    lumber2: { x: 10, y: 10 },
  };

  const result = computePoints(input);

  test("p1", () => {
    expectVector(result.p1, 32.0, 10.0);
  });

  test("p2", () => {
    expectVector(result.p2, 366.0, 68.9);
  });

  test("p3", () => {
    expectVector(result.p3, 366.0, 59.4);
  });

  test("p4", () => {
    expectVector(result.p4, 370.5, 59.4);
  });

  test("p5", () => {
    expectVector(result.p5, 370.5, 68.9);
  });

  test("p6", () => {
    expectVector(result.p6, 27.5, 10.0);
  });

  test("p7", () => {
    expectVector(result.p7, 27.5, 0.5);
  });

  test("p8", () => {
    expectVector(result.p8, 32.0, 10.0);
  });

  test("p9", () => {
    expectVector(result.p9, 32.0, 0.5);
  });

  test("p10", () => {
    expectVector(result.p10, 367.7, 59.05);
  });
});
