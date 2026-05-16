import { franc } from 'franc';

export default function langDetector(req, res, next) {
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';

  if (!text) {
    return res.status(400).json({
      success: false,
      error: 'The text field is required and cannot be empty.',
    });
  }

  const languageCode = franc(text, { minLength: 3 });
  req.languageData = {
    languageCode: languageCode || 'und',
  };

  next();
}
