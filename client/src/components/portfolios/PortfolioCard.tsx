import { Link } from 'react-router-dom';
import { Portfolio } from '@/api/portfolios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ExternalLink, Eye } from 'lucide-react';

interface PortfolioCardProps {
  portfolio: Portfolio;
  showUser?: boolean;
}

export function PortfolioCard({ portfolio, showUser = true }: PortfolioCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow overflow-hidden group">
      {portfolio.images && portfolio.images[0] && (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={portfolio.images[0]}
            alt={portfolio.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg line-clamp-1">{portfolio.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {portfolio.description || 'No description'}
        </CardDescription>
      </CardHeader>
      {showUser && (
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-xs">
                  {portfolio.user.name[0]}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">
                {portfolio.user.name}
              </span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Eye className="w-4 h-4" />
              <span>View</span>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
