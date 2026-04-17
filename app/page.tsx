import ImageTabs from "@/components/image-tabs";
import Navbar from "@/components/navbar";
import { Button } from "@/components/ui/button";
import {ArrowRight, Briefcase, CheckCircle2, TrendingUp} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
  <div className="flex min-h-screen flex-col bg-white">
    <main className="flex-1">
      {/*Hero Section*/}
      <section className="container mx-auto px-4 py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-black mb-4 text-6xl font-bold">
            A melhor plataforma de acompanhamento de candidaturas de emprego
          </h1>
          <p className="text-muted-foreground mb-6 text-xl">
            Acompanhe, gerencie e organize suas candidaturas de emprego em um só lugar
          </p>
          <div className="flex flex-col items-center gap-4">
            <Link href="/sign-up"> 
            <Button size="lg" className="h-12 px-8 text-lg font-medium">
              Faça um teste grátis <ArrowRight className="ml-2" />
            </Button>
            </Link>
            <p className="text-sm text-muted-foreground">
              Não é preciso usar cartão de crédito
            </p>
          </div>
        </div> 
      </section> 

      {/*Hero images section with tabs*/ }
      <ImageTabs /> 

       {/*Features Action*/ }
        {/*Features Section*/}
<section className="border-t bg-slate-50/50 py-24">
  <div className="container mx-auto px-4">
    {/* Grid que muda de 1 coluna no celular para 3 no computador */}
    <div className="grid gap-8 md:grid-cols-3">
      
      {/* Card 1 */}
      <div className="group flex flex-col rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
          <Briefcase className="h-7 w-7 text-primary" />
        </div>
        <h3 className="mb-3 text-xl font-bold text-black">
          Organize Candidaturas
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          Crie frames personalizados e colunas para acompanhar suas candidaturas 
          de emprego em cada etapa do processo.
        </p>
      </div>

      {/* Card 2 */}
      <div className="group flex flex-col rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
          <TrendingUp className="h-7 w-7 text-primary" />
        </div>
        <h3 className="mb-3 text-xl font-bold text-black">
          Acompanhe seu Progresso
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          Acompanhe o status da sua candidatura com quadros Kanban visuais, desde a inscrição até a oferta final.
        </p>
      </div>

      {/* Card 3 */}
      <div className="group flex flex-col rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
          <CheckCircle2 className="h-7 w-7 text-primary" />
        </div>
        <h3 className="mb-3 text-xl font-bold text-black">
          Seja Organizado
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          Nunca perca o controle. Mantenha todas as suas notas, contatos e informações de busca em um só lugar.
        </p>
      </div>

    </div>
  </div>
</section>
      
    </main>     
  </div>
   );
}
