import { SocialProfile } from "@shared/types";
import { Card, CardContent } from "@/components/ui/card";

interface SocialProfilesProps {
  profiles: SocialProfile[];
}

const SocialProfiles = ({ profiles }: SocialProfilesProps) => {
  return (
    <Card className="mt-6">
      <CardContent className="p-6">
        <h2 className="text-lg font-medium text-neutral-900 mb-4">Social Profiles</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {profiles.map((profile, index) => (
            <a 
              key={index}
              href={profile.url} 
              className="flex flex-col items-center p-4 rounded-lg border border-neutral-200 hover:border-primary-500 hover:shadow-sm transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={`${profile.icon} text-2xl text-neutral-700`}></i>
              <span className="mt-2 text-sm font-medium text-neutral-700">{profile.platform}</span>
              {profile.followers && (
                <span className="text-xs text-neutral-500">{profile.followers} Followers</span>
              )}
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SocialProfiles;
