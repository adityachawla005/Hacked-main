export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const CLUE = process.env.CLUE;
  const DATE = process.env.DATE;
  const FINAL_CLUE = process.env.FINAL_CLUE;

  const { date } = req.body || {};
  const ua = req.headers["user-agent"] || "";

  const legacyPatterns = [
    /MSIE/i,
    /Trident/i,
    /Netscape/i,
    /Opera\/9/i,
    /Firefox\/[1-3]\./i
  ];

  const legacyBrowser = legacyPatterns.some((pattern) => pattern.test(ua));

  if (!legacyBrowser) {
    return res.status(200).json({
      ok: true,
      stage: 1,
      clue: CLUE
    });
  }

  if (date !== DATE) {
    return res.status(200).json({
      ok: true,
      stage: 2,
      clue: "I just love turkeys"
    });
  }

  return res.status(200).json({
    ok: true,
    stage: 3,
    clue: FINAL_CLUE
  });
}