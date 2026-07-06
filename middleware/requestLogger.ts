// // middleware/requestLogger.ts

// import { type Request,type Response, type NextFunction } from "express";
// import chalk from "chalk";
// import crypto from "crypto";

// export const requestLogger = (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ): void => {
//   const start = process.hrtime.bigint();

//   const requestId = crypto.randomUUID().slice(0, 8);

//   const timestamp = new Date().toLocaleString();

//   console.log(
//     chalk.cyan.bold(
//       `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`
//     )
//   );

//   console.log(
//     `${chalk.magenta("📌 Request")} ${chalk.gray(`#${requestId}`)}`
//   );

//   console.log(
//     `${chalk.blue("🕒 Time")}      ${chalk.white(timestamp)}`
//   );

//   console.log(
//     `${chalk.green("🚀 Route")}     ${chalk.bold(req.method)} ${chalk.yellow(
//       req.originalUrl
//     )}`
//   );

//   console.log(
//     `${chalk.cyan("🌍 IP")}        ${req.ip}`
//   );

//   console.log(
//     `${chalk.gray("🖥️  Agent")}     ${req.get("user-agent")}`
//   );

//   if (Object.keys(req.query).length > 0) {
//     console.log(
//       `${chalk.yellow("🔍 Query")}     ${JSON.stringify(req.query, null, 2)}`
//     );
//   }

//   if (
//     req.body &&
//     Object.keys(req.body).length > 0 &&
//     process.env.NODE_ENV !== "production"
//   ) {
//     console.log(
//       `${chalk.magenta("📦 Body")}      ${JSON.stringify(
//         req.body,
//         null,
//         2
//       )}`
//     );
//   }

//   res.on("finish", () => {
//     const duration =
//       Number(process.hrtime.bigint() - start) / 1_000_000;

//     let statusColor = chalk.green;

//     if (res.statusCode >= 500) {
//       statusColor = chalk.red;
//     } else if (res.statusCode >= 400) {
//       statusColor = chalk.yellow;
//     } else if (res.statusCode >= 300) {
//       statusColor = chalk.cyan;
//     }

//     console.log(
//       `${chalk.green("✅ Response")}  ${statusColor.bold(
//         res.statusCode.toString()
//       )}`
//     );

//     console.log(
//       `${chalk.blue("⚡ Duration")}  ${duration.toFixed(2)} ms`
//     );

//     console.log(
//       chalk.cyan.bold(
//         `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`
//       )
//     );
//   });

//   next();
// };