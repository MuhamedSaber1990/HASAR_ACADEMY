import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { portfoliosApi, UserPortfolio } from '@/api/portfolios';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PortfolioEditor } from '@/components/portfolios';
import { Card, CardContent } from '@/components/ui/card';

export default function EditPortfolioPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<UserPortfolio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPortfolio();
  }, [id]);

  const loadPortfolio = async () => {
    if (!user || !id) return;
    const { data } = await portfoliosApi.getByUser(user.id);
    if (data?.portfolios) {
      const found = data.portfolios.find(p => p.id === Number(id));
      setPortfolio(found || null);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p>Loading...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!portfolio) {
    return (
      <DashboardLayout>
        <Card>
          <CardContent className="py-8 text-center">
            <p>Portfolio not found</p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <PortfolioEditor mode="edit" portfolio={portfolio} />
      </div>
    </DashboardLayout>
  );
}
