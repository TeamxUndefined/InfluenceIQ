import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const About = () => {
  return (
    <>
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-neutral-900">About InfluenceIQ</h1>
            <p className="mt-2 text-lg text-neutral-600 max-w-3xl mx-auto">
              Redefining how we measure and understand public influence
            </p>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg prose-slate mx-auto">
            <h2>Our Mission</h2>
            <p>
              At InfluenceIQ, we believe that public influence should be measured by more than just popularity metrics. 
              While follower counts and view statistics are easy to track, they don't tell us anything about the 
              <strong> quality</strong> of a person's influence, their <strong>credibility</strong>, or their 
              <strong> lasting impact</strong>.
            </p>
            <p>
              Our platform was developed to provide a more nuanced, data-driven approach to understanding who truly 
              influences public discourse and why. We combine multiple metrics—analyzing credibility, longevity, and 
              meaningful engagement—to create a holistic picture of a public figure's influence.
            </p>
            
            <h2>Our Methodology</h2>
            <p>
              The InfluenceIQ score is calculated using a sophisticated algorithm that goes beyond surface-level metrics. 
              Here's what goes into our rankings:
            </p>
            
            <Card className="my-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Credibility (33%)</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Factual Accuracy:</strong> How often are their public statements verified as accurate?</li>
                  <li><strong>Source Quality:</strong> Do they reference reliable sources?</li>
                  <li><strong>Consistency:</strong> Is their messaging consistent over time?</li>
                  <li><strong>Expertise:</strong> Do they speak from a position of education or experience?</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="my-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Longevity (33%)</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Career Duration:</strong> How long have they maintained relevance?</li>
                  <li><strong>Impact Sustainability:</strong> Do their contributions have lasting effects?</li>
                  <li><strong>Milestone Achievements:</strong> What significant contributions have they made?</li>
                  <li><strong>Industry Relevance:</strong> How impactful are they within their field?</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="my-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Engagement (33%)</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Audience Interaction:</strong> Quality and depth of audience connections</li>
                  <li><strong>Media Mentions:</strong> Frequency and context of appearances in credible media</li>
                  <li><strong>Online Presence:</strong> The nature and impact of their digital footprint</li>
                  <li><strong>Community Impact:</strong> Real-world effects of their influence</li>
                </ul>
              </CardContent>
            </Card>
            
            <h2>Data Sources</h2>
            <p>
              Our data comes from a variety of public sources including:
            </p>
            <ul>
              <li>Wikipedia and other encyclopedic resources</li>
              <li>Academic publications and citations</li>
              <li>Public social media profiles and engagement patterns</li>
              <li>News article analysis from reputable outlets</li>
              <li>Public records and verified achievements</li>
            </ul>
            <p>
              For this demonstration, we're using pre-populated demo data that reflects realistic patterns based on our methodology.
            </p>
            
            <Separator className="my-8" />
            
            <h2>Frequently Asked Questions</h2>
            
            <Accordion type="single" collapsible className="w-full my-6">
              <AccordionItem value="item-1">
                <AccordionTrigger>Is this meant to rank popularity?</AccordionTrigger>
                <AccordionContent>
                  No, popularity is often a poor indicator of meaningful influence. Our system specifically aims to look beyond 
                  popularity to measure more substantial forms of influence.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger>How often are scores updated?</AccordionTrigger>
                <AccordionContent>
                  In a live environment, scores would be recalculated weekly, with major events triggering immediate recalculations.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger>Can scores change significantly?</AccordionTrigger>
                <AccordionContent>
                  Yes. While longevity tends to be stable, credibility can shift based on new information, and engagement metrics 
                  can fluctuate with public interest.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4">
                <AccordionTrigger>Are these rankings biased?</AccordionTrigger>
                <AccordionContent>
                  We strive for objectivity by using multiple data sources and balancing different factors. Our algorithm doesn't consider 
                  political affiliation, personal backgrounds, or other potential sources of bias—only measurable factors related to influence quality.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            <h2>The Future of InfluenceIQ</h2>
            <p>
              We envision InfluenceIQ becoming the gold standard for evaluating public figures, providing:
            </p>
            <ul>
              <li>Real-time scoring updates based on current events</li>
              <li>Expanded profiles with historical score tracking</li>
              <li>Industry-specific rankings across more categories</li>
              <li>Integration with research tools for journalists and academics</li>
              <li>API access for developers to build on our platform</li>
            </ul>
            <p>
              By offering a more sophisticated way to evaluate influence, we hope to elevate public discourse and recognition of truly impactful figures.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
