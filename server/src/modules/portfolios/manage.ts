import { Request, Response } from 'express';
import { db } from '../../db/index.js';
import { portfolios, users } from '../../db/schema.js';
import { eq } from 'drizzle-orm';
import { AuthRequest } from '../../middleware/auth.js';

export const listPortfolios = async (req: Request, res: Response) => {
  try {
    const allPortfolios = await db.select({
      id: portfolios.id,
      title: portfolios.title,
      description: portfolios.description,
      images: portfolios.images,
      links: portfolios.links,
      createdAt: portfolios.createdAt,
      user: {
        id: users.id,
        name: users.name,
        avatarUrl: users.avatarUrl,
      },
    })
      .from(portfolios)
      .innerJoin(users, eq(portfolios.userId, users.id))
      .orderBy(portfolios.createdAt);

    res.json({ portfolios: allPortfolios });
  } catch (error) {
    console.error('List portfolios error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createPortfolio = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, images, links } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const [newPortfolio] = await db.insert(portfolios).values({
      userId: req.user!.id,
      title,
      description,
      images,
      links,
    }).returning();

    res.status(201).json({ portfolio: newPortfolio });
  } catch (error) {
    console.error('Create portfolio error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updatePortfolio = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, images, links } = req.body;

    const portfolio = await db.query.portfolios.findFirst({
      where: eq(portfolios.id, Number(id)),
    });

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    if (portfolio.userId !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this portfolio' });
    }

    const [updatedPortfolio] = await db.update(portfolios)
      .set({
        title: title ?? undefined,
        description: description ?? undefined,
        images: images ?? undefined,
        links: links ?? undefined,
      })
      .where(eq(portfolios.id, Number(id)))
      .returning();

    res.json({ portfolio: updatedPortfolio });
  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deletePortfolio = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const portfolio = await db.query.portfolios.findFirst({
      where: eq(portfolios.id, Number(id)),
    });

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    if (portfolio.userId !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this portfolio' });
    }

    await db.delete(portfolios).where(eq(portfolios.id, Number(id)));

    res.json({ message: 'Portfolio deleted successfully' });
  } catch (error) {
    console.error('Delete portfolio error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserPortfolio = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const userPortfolios = await db.query.portfolios.findMany({
      where: eq(portfolios.userId, Number(userId)),
    });

    res.json({ portfolios: userPortfolios });
  } catch (error) {
    console.error('Get user portfolio error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
