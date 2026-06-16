import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ClientPortal() {
  return (
    <PageLayout>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-muted/30">
        <Card className="w-full max-w-md border-none shadow-2xl rounded-[3rem] overflow-hidden">
          <div className="bg-primary p-12 text-center">
            <div className="w-20 h-20 bg-black text-primary rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-3xl font-black mb-2">Client Portal</h2>
            <p className="font-bold text-black/60">Access your projects & invoices</p>
          </div>
          <CardContent className="p-10 bg-background">
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Client Email</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <Input placeholder="your@email.com" className="h-12 pl-12 bg-muted/50 border-none rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Password</label>
                  <button type="button" className="text-xs text-primary font-bold">Forgot?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <Input type="password" placeholder="••••••••" className="h-12 pl-12 bg-muted/50 border-none rounded-xl" />
                </div>
              </div>
              <Button className="w-full h-14 bg-black text-white hover:bg-secondary rounded-xl font-bold group">
                Login to Portal <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Not a client yet? <button type="button" className="text-primary font-bold">Request Access</button></p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
