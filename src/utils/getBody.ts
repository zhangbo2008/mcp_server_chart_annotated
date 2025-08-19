import type { IncomingMessage } from "node:http";

export function getBody(request: IncomingMessage) {
  return new Promise((resolve) => {
    const bodyParts: Buffer[] = [];
    let body: string;
    request
      .on("data", (chunk) => { // .on是监听  获取数据用这个方法.  data是监听数据, end是监听结束.
        bodyParts.push(chunk);
      })
      .on("end", () => {
        body = Buffer.concat(bodyParts).toString();
        resolve(JSON.parse(body));
      });
  });
}
