import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { portfoliosApi, Portfolio } from '@/api/portfolios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ExternalLink, Globe, Instagram, Linkedin } from 'lucide-react';

export default function PortfolioDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPortfolio();
  }, [id]);

  const loadPortfolio = async () => {
    // For now, fetch all and find by ID
    const { data } = await portfoliosApi.list();
    if (data?.portfolios) {
      const found = data.portfolios.find(p => p.id === Number(id));
      setPortfolio(found || null);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Portfolio not found</p>
          <Link to="/portfolios">
            <Button variant="outline">Back to Portfolios</Button>
          </Link>
        </div>
      </div>
    );
  }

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
            <Link to="/portfolios">
              <Button variant="ghost">Portfolios</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold mb-4">{portfolio.title}</h1>
            
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12">
                <AvatarFallback>{portfolio.user.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-lg">{portfolio.user.name}</p>
                <p className="text-sm text-muted-foreground">Creative Professional</p>
              </div>
            </div>
          </div>

          {portfolio.description && (
            <Card className="mb-8">
              <CardContent className="pt-6">
                <p className="text-lg">{portfolio.description}</p>
              </CardContent>
            </Card>
          )}

          {portfolio.images && portfolio.images.length > 0 && (
            <div className="grid gap-6 mb-8">
              {portfolio.images.map((image, index) => (
                <div key={index} className="aspect-video rounded-lg overflow-hidden bg-muted">
                  <img
                    src={image}
                    alt={`${portfolio.title} - ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          )}

          {portfolio.links && Object.keys(portfolio.links).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>External Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  {portfolio.links.behance && (
                    <a
                      href={portfolio.links.behance}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-500 hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Behance
                    </a>
                  )}
                  {portfolio.links.website && (
                    <a
                      href={portfolio.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-500 hover:underline"
                    >
                      <Globe className="w-4 h-4" />
                      Website
                    </a>
                  )}
                  {portfolio.links.instagram && (
                    <a
                      href={portfolio.links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-pink-500 hover:underline"
                    >
                      <Instagram className="w-4 h-4" />
                      Instagram
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
