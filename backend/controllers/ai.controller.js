const reviewCode = require("../services/ai.service");

exports.reviewCode = async (req, res) => {
  try {

    const { code, language } = req.body;

    const review = await reviewCode(code, language);

    res.json({
      success: true,
      review
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};