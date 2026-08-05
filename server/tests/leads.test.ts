import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import request from "supertest";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  test,
} from "vitest";
import { app } from "../src/app";

describe("leads API", () => {
  let testDirectory: string;

  beforeEach(async () => {
    testDirectory = await mkdtemp(
      path.join(os.tmpdir(), "brighte-eats-"),
    );

    process.env.LEADS_DATA_FILE = path.join(
      testDirectory,
      "leads.json",
    );
  });

  afterEach(async () => {
    delete process.env.LEADS_DATA_FILE;

    await rm(testDirectory, {
      recursive: true,
      force: true,
    });
  });

  test("creates a lead and returns it from the list endpoint", async () => {
    const leadInput = {
      name: "Alex Smith",
      email: "alex@example.com",
      mobile: "0412 345 678",
      postcode: "2000",
      services: ["delivery", "payment"],
    };

    const createResponse = await request(app)
      .post("/api/leads")
      .send(leadInput);

    expect(createResponse.status).toBe(201);

    expect(createResponse.body).toEqual(
      expect.objectContaining({
        ...leadInput,
        id: expect.any(String),
        createdAt: expect.any(String),
      }),
    );

    const listResponse = await request(app).get(
      "/api/leads",
    );

    expect(listResponse.status).toBe(200);
    expect(listResponse.body).toHaveLength(1);

    expect(listResponse.body[0]).toEqual(
      expect.objectContaining({
        ...leadInput,
        id: createResponse.body.id,
      }),
    );
  });
});