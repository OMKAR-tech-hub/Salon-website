import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SocialMediaSection = () => {
  const socialPlatforms = [
    {
      name: 'Instagram',
      handle: '@salonluxe',
      followers: '12.5K',
      icon: 'Instagram',
      url: 'https://instagram.com/salonluxe',
      color: 'from-purple-500 to-pink-500',
      description: 'Daily inspiration & behind-the-scenes'
    },
    {
      name: 'Facebook',
      handle: 'Salon Luxe',
      followers: '8.2K',
      icon: 'Facebook',
      url: 'https://facebook.com/salonluxe',
      color: 'from-blue-600 to-blue-700',
      description: 'Community updates & events'
    }
  ];

  const recentPosts = [
    {
      id: 1,
      platform: 'Instagram',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300&h=300&fit=crop',
      caption: 'Fresh balayage transformation ✨ Swipe to see the before!',
      likes: 234,
      comments: 18,
      timeAgo: '2 hours ago'
    },
    {
      id: 2,
      platform: 'Instagram',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?w=300&h=300&fit=crop',
      caption: 'Sunday self-care vibes with our signature facial treatment 💆‍♀️',
      likes: 189,
      comments: 12,
      timeAgo: '1 day ago'
    },
    {
      id: 3,
      platform: 'Facebook',
      image: 'https://images.pixabay.com/photo/2016/03/27/07/32/beauty-1282265_1280.jpg?w=300&h=300&fit=crop',
      caption: 'Thank you to all our amazing clients! Your trust means everything to us 💕',
      likes: 156,
      comments: 24,
      timeAgo: '3 days ago'
    }
  ];

  const handleSocialClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="text-center lg:text-left">
        <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
          Follow Our Journey
        </h2>
        <p className="font-body text-muted-foreground">
          Stay connected for daily inspiration, tips, and behind-the-scenes moments
        </p>
      </div>
      {/* Social Platform Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {socialPlatforms?.map((platform, index) => (
          <div key={index} className="bg-card rounded-lg border border-border p-6 hover:shadow-soft transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${platform?.color} rounded-lg flex items-center justify-center`}>
                  <Icon name={platform?.icon} size={24} color="white" />
                </div>
                <div>
                  <h3 className="font-body font-semibold text-foreground">
                    {platform?.name}
                  </h3>
                  <p className="font-caption text-sm text-muted-foreground">
                    {platform?.handle}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-body font-semibold text-foreground">
                  {platform?.followers}
                </p>
                <p className="font-caption text-xs text-muted-foreground">
                  followers
                </p>
              </div>
            </div>
            
            <p className="font-body text-sm text-muted-foreground mb-4">
              {platform?.description}
            </p>
            
            <Button
              variant="outline"
              fullWidth
              onClick={() => handleSocialClick(platform?.url)}
              iconName="ExternalLink"
              iconPosition="right"
            >
              Follow on {platform?.name}
            </Button>
          </div>
        ))}
      </div>
      {/* Recent Posts */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-body font-semibold text-foreground flex items-center">
            <Icon name="Heart" size={20} color="var(--color-primary)" className="mr-2" />
            Recent Posts
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSocialClick('https://instagram.com/salonluxe')}
            iconName="ExternalLink"
            iconPosition="right"
          >
            View All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentPosts?.map((post) => (
            <div key={post?.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-3">
                <Image
                  src={post?.image}
                  alt="Recent social media post"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                  <div className="bg-background/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                    <Icon 
                      name={post?.platform === 'Instagram' ? 'Instagram' : 'Facebook'} 
                      size={12} 
                      color="var(--color-primary)" 
                    />
                    <span className="font-caption text-xs text-foreground">
                      {post?.platform}
                    </span>
                  </div>
                </div>
              </div>
              
              <p className="font-body text-sm text-foreground mb-2 line-clamp-2">
                {post?.caption}
              </p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1">
                    <Icon name="Heart" size={12} />
                    <span>{post?.likes}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="MessageCircle" size={12} />
                    <span>{post?.comments}</span>
                  </span>
                </div>
                <span>{post?.timeAgo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Newsletter Signup */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20 p-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Icon name="Mail" size={24} color="var(--color-primary)" />
          </div>
          <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
            Stay in the Loop
          </h3>
          <p className="font-body text-muted-foreground mb-4">
            Get exclusive offers, beauty tips, and appointment reminders delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
            <Button
              variant="default"
              iconName="Send"
              iconPosition="right"
            >
              Subscribe
            </Button>
          </div>
          <p className="font-caption text-xs text-muted-foreground mt-2">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaSection;