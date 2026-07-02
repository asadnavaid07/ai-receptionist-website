import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import PublicHeader from "@/components/layout/public-header";

import { useSEO } from "@/lib/seo";
export default function BlogPostTemplate() {
    //   WRITE ARTICLE SCHEMA HERE 
  useSEO({ title: "Blog Post Title | Callacy AI", description: "Blog post description", canonical: "https://callacy.com/au/blog/blogname" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/blogname"},"headline":"Blog Post Title","description":"Blog post description","image":"https://callacy.com/logo.png","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />

       {/* ADD SEO TAGS HERE */}

       {/* Dont write under it */}
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        {/* Hero Section */}
        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Blog Post Title
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Blog post introduction that explains the main topic and value proposition.
              </p>
              
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 text-lg px-8 py-6">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Main Content</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Your blog post content goes here. You can add more sections as needed.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold text-lg mb-2">Key Point 1</h3>
                  <p className="text-muted-foreground">
                    Explanation of the first key point with supporting details.
                  </p>
                </div>
                
                <div className="p-6 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold text-lg mb-2">Key Point 2</h3>
                  <p className="text-muted-foreground">
                    Explanation of the second key point with supporting details.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-red-700 to-red-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Start your free trial today and see how Callacy AI can help your business.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}