import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { portfoliosApi, UserPortfolio } from '@/api/portfolios';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PortfolioCard } from '@/components/portfolios';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Briefcase } from 'lucide-react';

export default function UserPortfoliosPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState<UserPortfolio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadPortfolios();
  }, [user]);

  const loadPortfolios = async () => {
    if (!user) return;
    const { data } = await portfoliosApi.getByUser(user.id);
    if (data?.portfolios) {
      setPortfolios(data.portfolios);
    }
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this portfolio?')) {
      await portfoliosApi.delete(id);
      loadPortfolios();
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">My Portfolios</h1>
            <p className="text-muted-foreground">Showcase your work to potential clients</p>
          </div>
          <Link to="/dashboard/portfolios/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Portfolio
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        ) : portfolios.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Briefcase className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">
                You haven't created any portfolios yet.
              </p>
              <Link to="/dashboard/portfolios/new">
                <Button>Create Your First Portfolio</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio) => (
              <div key={portfolio.id} className="relative group">
                <PortfolioCard 
                  portfolio={{
                    ...portfolio,
                    user: { id: user!.id, name: user!.name }
                  }} 
                  showUser={false}
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => navigate(`/dashboard/portfolios/${portfolio.id}/edit`)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(portfolio.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
