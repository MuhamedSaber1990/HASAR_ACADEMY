import { Response } from 'express';
import { db } from '../../db/index.js';
import { users } from '../../db/schema.js';
import { eq } from 'drizzle-orm';
import { AuthRequest } from '../../middleware/auth.js';

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, avatarUrl } = req.body;

    if (req.user?.id !== Number(id) && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this profile' });
    }

    const [updatedUser] = await db.update(users)
      .set({
        name: name ?? undefined,
        avatarUrl: avatarUrl ?? undefined,
        updatedAt: new Date(),
      })
      .where(eq(users.id, Number(id)))
      .returning();

    res.json({
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        avatarUrl: updatedUser.avatarUrl,
        role: updatedUser.role,
      },
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
