import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { portfoliosApi, Portfolio } from '@/api/portfolios';
import { PortfolioCard } from '@/components/portfolios';
import { PortfolioListSkeleton } from '@/components/ui/skeletons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function PortfoliosPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPortfolios();
  }, []);

  const loadPortfolios = async () => {
    const { data, error: err } = await portfoliosApi.list();
    if (err) {
      setError(err);
    } else if (data?.portfolios) {
      setPortfolios(data.portfolios);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-display text-xl font-bold text-gold">
            Hasar Academy
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost">Dashboard</Button>
            </Link>
            <Link to="/courses">
              <Button variant="ghost">Courses</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">Portfolio Gallery</h1>
          <p className="text-muted-foreground">
            Discover work from our community of creative professionals
          </p>
        </div>

        {loading ? (
          <PortfolioListSkeleton />
        ) : error ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-destructive mb-4">Failed to load portfolios: {error}</p>
              <Button onClick={loadPortfolios}>Try Again</Button>
            </CardContent>
          </Card>
        ) : portfolios.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">
                No portfolios yet. Be the first to showcase your work!
              </p>
              <Link to="/dashboard">
                <Button variant="outline">Go to Dashboard</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio) => (
              <PortfolioCard key={portfolio.id} portfolio={portfolio} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
