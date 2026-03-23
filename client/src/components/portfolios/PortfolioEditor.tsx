import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { portfoliosApi, UserPortfolio } from '@/api/portfolios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, X, Upload } from 'lucide-react';

interface PortfolioEditorProps {
  portfolio?: UserPortfolio;
  mode: 'create' | 'edit';
}

export function PortfolioEditor({ portfolio, mode }: PortfolioEditorProps) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(portfolio?.title || '');
  const [description, setDescription] = useState(portfolio?.description || '');
  const [images, setImages] = useState<string[]>(portfolio?.images || []);
  const [links, setLinks] = useState<Record<string, string>>(
    portfolio?.links || { behance: '', website: '', instagram: '' }
  );
  const [loading, setLoading] = useState(false);
  const [newImage, setNewImage] = useState('');

  const handleAddImage = () => {
    if (newImage.trim()) {
      setImages([...images, newImage.trim()]);
      setNewImage('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleLinkChange = (platform: string, value: string) => {
    setLinks({ ...links, [platform]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      if (mode === 'create') {
        await portfoliosApi.create({ title, description, images, links });
      } else if (portfolio) {
        await portfoliosApi.update(portfolio.id, { title, description, images, links });
      }
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to save portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{mode === 'create' ? 'Create Portfolio' : 'Edit Portfolio'}</CardTitle>
        <CardDescription>
          Showcase your best work to potential clients
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Title</label>
            <Input
              placeholder="Portfolio title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea
              placeholder="Describe your work and skills..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Images</label>
            <div className="flex gap-2">
              <Input
                placeholder="Add image URL"
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
              />
              <Button type="button" variant="secondary" onClick={handleAddImage}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {images.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-2">
                {images.map((img, index) => (
                  <div key={index} className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-1 right-1 w-6 h-6"
                      onClick={() => handleRemoveImage(index)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">External Links</label>
            <div className="grid gap-2">
              <Input
                placeholder="Behance URL"
                value={links.behance || ''}
                onChange={(e) => handleLinkChange('behance', e.target.value)}
              />
              <Input
                placeholder="Website URL"
                value={links.website || ''}
                onChange={(e) => handleLinkChange('website', e.target.value)}
              />
              <Input
                placeholder="Instagram URL"
                value={links.instagram || ''}
                onChange={(e) => handleLinkChange('instagram', e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : mode === 'create' ? 'Create Portfolio' : 'Save Changes'}
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate(-1)}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
