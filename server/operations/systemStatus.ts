import { spawn } from "node:child_process";

export function cpuStatus(): Promise<string> {
  return new Promise((resolve, reject) => {
    const sar = spawn("sar", ["-u", "1", "1"], {
      env: { ...process.env, LC_ALL: "C" },
    });

    let output = "";

    sar.stdout.setEncoding("utf-8");
    sar.stderr.setEncoding("utf-8");

    sar.stdout.on("data", (chunk: string) => {
      output += chunk;
    });

    sar.once("error", reject);

    sar.once("close", (code: number) => {
      if (code === 0) {
        const regex = new RegExp(
          `${new Date().toTimeString().split(" ")[0]} *[A-Z]*\ *([0-9\.]*)`,
          "im",
        );
        resolve(regex.exec(output)?.[1] || "error");
      } else {
        reject(new Error());
      }
    });
  });
}

export function ramStatus(): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const sar = spawn("free", ["-g"], {
      env: { ...process.env, LC_ALL: "C" },
    });

    let output = "";

    sar.stdout.setEncoding("utf-8");
    sar.stderr.setEncoding("utf-8");

    sar.stdout.on("data", (chunk: string) => {
      output += chunk;
    });

    sar.once("error", reject);

    sar.once("close", (code) => {
      if (code === 0) {
        const regex = new RegExp(
          /Mem:\ *[A-z]*\ *([0-9\.]*)\ *([0-9\.]*)/,
          "im",
        );
        resolve([
          regex.exec(output)?.[1] || "error",
          regex.exec(output)?.[2] || "error",
        ]);
      } else {
        reject(new Error());
      }
    });
  });
}

function normalizeToGB(storage: string) {
  type MemoryUnits = "M" | "G" | "T";

  const transforms: Partial<Record<string, number>> = {
    M: 0.001,
    G: 1,
    T: 1000,
  };

  const memory = storage.slice(0, storage.length - 1);
  const unitOfMeasure: string = storage.slice(-1) || "M";
  return `${parseFloat(memory) * transforms[unitOfMeasure] ? transforms[unitOfMeasure] : 1}`;
}

export function storageStatus(): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const sar = spawn("df", ["-h", "--local", "--total"], {
      env: { ...process.env, LC_ALL: "C" },
    });

    let output = "";

    sar.stdout.setEncoding("utf-8");
    sar.stderr.setEncoding("utf-8");

    sar.stdout.on("data", (chunk: string) => {
      output += chunk;
    });

    sar.once("error", reject);

    sar.once("close", (code) => {
      if (code === 0) {
        const regex = new RegExp(
          /total\ *[0-9\.]*[TGM]{1}\ *([0-9\.]*[TGM]{1})\ *([0-9\.]*[TGM]{1})/,
          "im",
        );
        const storageAvailable =
          regex.exec(output) != null && regex.exec(output)[1] != null
            ? normalizeToGB(regex.exec(output)[1])
            : "0.0M";

        const storageUsed =
          regex.exec(output) != null && regex.exec(output)[2] != null
            ? normalizeToGB(regex.exec(output)[2])
            : "0.0M";

        resolve([storageAvailable, storageUsed]);
      } else {
        reject(new Error());
      }
    });
  });
}
