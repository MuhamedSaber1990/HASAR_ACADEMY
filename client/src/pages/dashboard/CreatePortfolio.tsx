import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PortfolioEditor } from '@/components/portfolios';

export default function CreatePortfolioPage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <PortfolioEditor mode="create" />
      </div>
    </DashboardLayout>
  );
}
