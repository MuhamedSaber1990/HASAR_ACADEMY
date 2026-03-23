import { Request, Response } from 'express';
import { AuthRequest } from '../../middleware/auth.js';

export const me = async (req: AuthRequest, res: Response) => {
  try {
    res.json({
      user: req.user,
    });
  } catch (error) {
    console.error('Me error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
