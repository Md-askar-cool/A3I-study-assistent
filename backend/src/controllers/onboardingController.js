// backend/src/controllers/onboardingController.js
const prisma = require("../config/db");

exports.completeOnboarding = async (req, res) => {
  try {
    const userId = req.user.id;
    const { nativeLanguage, knowsEnglish, educationType, standard, collegeYear, department } = req.body;

    if (!nativeLanguage || !knowsEnglish || !educationType) {
      return res.status(400).json({ error: "nativeLanguage, knowsEnglish and educationType are required" });
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        nativeLanguage,
        knowsEnglish,
        educationType,
        standard: standard ? Number(standard) : null,
        collegeYear: collegeYear ? Number(collegeYear) : null,
        department: department || null
      }
    });

    const { passwordHash: _omit, ...safeUser } = user;
    res.json({ message: "Onboarding complete", user: safeUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Onboarding failed" });
  }
};
