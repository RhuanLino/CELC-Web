import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, HandHeart, HeartHandshake, MapPin, School, Sparkles, SunMedium, Users } from "lucide-react";
import { AvisoHome } from "@/modules/site/components/aviso-home";
import { casa } from "@/modules/site/data/casa";

// Recalcula a página a cada hora, para os avisos entrarem e saírem na data certa.
export const revalidate = 3600;

const atividades = [
    { icon: HeartHandshake, href: "/atendimentos", titulo: "Atendimento espiritual", texto: "Acolhimento, orientação, passes, corrente de cura e evangelização em um ambiente de paz.", detalhe: casa.atendimento },
    { icon: HandHeart, href: "/projetos-sociais", titulo: "Projetos sociais", texto: "Iniciativas que transformam cuidado em ação, apoiando famílias e comunidades da nossa região.", detalhe: "Caridade em movimento" },
    { icon: School, href: "/escolas", titulo: "Escolas e formação", texto: "Espaços de estudo, desenvolvimento mediúnico e formação para crianças, jovens e adultos.", detalhe: "Aprender para servir melhor" },
];

const agenda = [
    { dia: "DOM", hora: "10h", titulo: "Missa Cristã", nota: "Primeiro domingo do mês, com batizados e casamentos" },
    { dia: "DOM", hora: "15h", titulo: "Atendimento público", nota: "Das 15h às 17h, com palestra, passes, corrente de cura e sopa fraterna" },
    { dia: "DOM", hora: "15h", titulo: "Orientação espiritual e desobsessão", nota: "Durante o atendimento público" },
    { dia: "SÁB", hora: "15h", titulo: "Desenvolvimento mediúnico", nota: "Estudo e prática responsável" },
];

const mensagens = [
    { titulo: "Coerência", texto: "Não exijas dos outros qualidades que ainda não possuem." },
    { titulo: "Chico Xavier", texto: "O Cristo não pediu muita coisa, não exigiu que as pessoas escalassem o Everest ou fizessem grandes sacrifícios. Ele só pediu que nos amássemos uns aos outros." },
    { titulo: "Allan Kardec", texto: "A nossa felicidade será naturalmente proporcional em relação à felicidade que fizermos para os outros." },
];

export default function HomePage() {
    return <main className="overflow-hidden">
            <section className="relative flex min-h-[780px] items-end bg-[#083754] pb-16 pt-36 sm:items-center sm:pb-0">
                <Image src="/celc-hero.jpg" alt="Mar ao amanhecer, símbolo de serenidade e renovação" fill priority className="object-cover" sizes="100vw" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,37,57,.93)_0%,rgba(5,45,70,.7)_47%,rgba(5,45,70,.12)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(4,37,57,.55),transparent_55%)]" />
                <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8"><div className="max-w-3xl text-white">
                    <AvisoHome /><div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[.28em] text-[#f5c95b]"><span className="h-px w-12 bg-[#f5c95b]" />Desde 1977, uma casa para todos</div>
                    <h1 className="font-serif text-5xl leading-[1.03] tracking-[-.03em] sm:text-6xl lg:text-[5.25rem]">Um caminho de luz, <em className="font-normal text-[#f7d878]">acolhimento</em> e transformação.</h1>
                    <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">Fé, conhecimento e caridade unidos para o desenvolvimento espiritual e o bem-estar de cada pessoa.</p>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row"><a href="#atividades" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#f2c34f] px-7 py-4 font-bold text-[#123b52] shadow-xl transition hover:-translate-y-0.5 hover:bg-[#f8d776]">Conheça nossos atendimentos <ArrowRight className="size-4 group-hover:translate-x-1" /></a><Link href="/contato" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-4 font-bold backdrop-blur hover:bg-white hover:text-[#123b52]"><MapPin className="size-4" />Visite a C.E.L.C</Link></div>
                </div></div>
                <div className="absolute bottom-0 right-0 hidden w-[37%] border-t border-l border-white/20 bg-[#073550]/70 px-8 py-6 text-white backdrop-blur-md xl:block"><div className="flex items-center gap-4"><span className="grid size-11 place-items-center rounded-full bg-white/10"><SunMedium className="size-5 text-[#f5c95b]" /></span><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#f5c95b]">Próximo encontro</p><p className="mt-1 font-serif text-xl">Domingo, às 15h</p></div></div></div>
            </section>

            <section id="a-casa" className="relative py-24 sm:py-32"><div className="absolute -right-36 top-0 size-[420px] rounded-full bg-[#efc75e]/10 blur-3xl" /><div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><div><p className="eyebrow">Nossa essência</p><h2 className="section-title mt-5">Uma casa feita de presença, escuta e serviço.</h2></div><div className="border-l border-[#d8cda9] pl-7 sm:pl-10"><p className="text-xl leading-9 text-[#456372]">A Casa Espiritualista Luz do Caminho é uma instituição religiosa e assistencial que pratica o bem de todas as formas, promovendo a caridade e o desenvolvimento intelectual, emocional e espiritual.</p><p className="mt-8 font-serif text-2xl italic text-[#0b5277]">“{casa.lema.texto}”</p><p className="mt-2 text-sm font-semibold text-[#8a6a1f]">{casa.lema.autor}</p><Link href="/a-casa" className="mt-8 inline-flex items-center gap-2 font-bold text-[#0b5277] hover:underline">Conheça nossa história <ArrowRight className="size-4" /></Link></div></div></section>

            <section id="atividades" className="bg-[#0a4668] py-24 text-white sm:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow gold">Cuidado integral</p><h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">Há muitas formas de encontrar o seu caminho.</h2></div><p className="max-w-md leading-7 text-white/70">Nossos trabalhos acolhem quem busca assistência espiritual e quem deseja viver sua religiosidade em comunidade.</p></div><div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-white/15 lg:grid-cols-3">
                {atividades.map(({ icon: Icon, href, titulo, texto, detalhe }, index) => <article key={titulo} className="group relative bg-[#0a4668] p-8 hover:bg-[#0d5279] sm:p-10"><span className="absolute right-7 top-7 font-serif text-5xl text-white/10">0{index + 1}</span><span className="grid size-14 place-items-center rounded-2xl bg-[#f4ce6a] text-[#16445d]"><Icon className="size-6" /></span><h3 className="mt-8 font-serif text-2xl"><Link href={href} className="after:absolute after:inset-0 hover:text-[#f4ce6a]">{titulo}</Link></h3><p className="mt-4 min-h-24 leading-7 text-white/70">{texto}</p><p className="mt-7 flex items-center gap-2 text-sm font-bold text-[#f4ce6a]"><Sparkles className="size-4" />{detalhe}</p></article>)}
                </div></div>
            </section>

            <section id="agenda" className="py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr]"><div><p className="eyebrow">Encontros</p><h2 className="section-title mt-5">Nossa agenda semanal.</h2><p className="mt-6 max-w-sm leading-7 text-[#58717d]">Chegue como você está. Nossa equipe estará pronta para orientar você na chegada.</p><Link href="/contato" className="mt-8 inline-flex items-center gap-2 font-bold text-[#0b5277] hover:underline">Ver localização <ArrowRight className="size-4" /></Link><p className="mt-8 max-w-sm rounded-2xl bg-[#fdf0c8] p-5 leading-6 text-[#5e531f]"><strong>Em breve:</strong> escola pública para crianças de 4 e 5 anos na C.E.L.C.</p></div><div className="divide-y divide-[#d9d1bb] border-y border-[#d9d1bb]">
                {agenda.map(item => <article key={item.titulo} className="grid grid-cols-[74px_1fr] gap-5 py-7 sm:grid-cols-[90px_90px_1fr_auto] sm:items-center"><div className="grid size-16 place-items-center rounded-2xl bg-[#e8efe9] text-xs font-black tracking-[.15em] text-[#0b5277]">{item.dia}</div><p className="font-serif text-2xl text-[#b07c15] sm:text-3xl">{item.hora}</p><div className="col-start-2 sm:col-start-auto"><h3 className="font-serif text-xl sm:text-2xl">{item.titulo}</h3><p className="mt-1 text-sm text-[#6c7d84]">{item.nota}</p></div><CalendarDays className="hidden size-5 text-[#9aabac] sm:block" /></article>)}
            </div></div></div></section>

            <section id="projetos" className="mx-4 overflow-hidden rounded-[2.5rem] bg-[#e6ede6] sm:mx-8 lg:mx-auto lg:max-w-[calc(100%-4rem)]"><div className="mx-auto grid max-w-7xl lg:grid-cols-2"><div className="relative min-h-[420px] bg-[#174f69] p-8 text-white sm:p-14"><div className="absolute right-0 top-0 size-64 rounded-full bg-[#f4ce6a]/15 blur-3xl" /><p className="eyebrow gold relative">Caridade que aproxima</p><h2 className="relative mt-6 max-w-lg font-serif text-4xl leading-tight sm:text-5xl">Quando a luz encontra propósito, ela se multiplica.</h2><p className="relative mt-6 max-w-lg leading-7 text-white/70">Nossos projetos sociais criam redes de apoio, educação e dignidade. Toda ajuda se transforma em presença na vida de alguém.</p><Link href="/como-ajudar" className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#16445d] hover:bg-[#f4ce6a]">Quero contribuir <HandHeart className="size-4" /></Link></div><div className="grid content-center gap-5 p-8 sm:p-14"><Feature icon={Users} title="Assistência às famílias" text="Acolhimento e suporte para quem mais precisa." /><Feature icon={School} title="Educação e futuro" text="Aprendizado como ferramenta de transformação." /></div></div></section>

            <section className="pt-24 sm:pt-32"><div className="mx-auto max-w-7xl px-5 sm:px-8"><p className="eyebrow">Mensagens</p><h2 className="section-title mt-5">Palavras para a caminhada.</h2><div className="mt-12 grid gap-5 lg:grid-cols-3">
                {mensagens.map(({ titulo, texto }) => <figure key={titulo} className="flex flex-col justify-between rounded-3xl bg-white p-8"><blockquote className="font-serif text-xl leading-8 text-[#0b5277]">“{texto}”</blockquote><figcaption className="mt-6 text-sm font-bold text-[#8a6a1f]">{titulo}</figcaption></figure>)}
            </div></div></section>

            <section className="py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="relative overflow-hidden rounded-[2.5rem] bg-[#f0c85e] px-7 py-12 sm:px-14 lg:flex lg:items-center lg:justify-between lg:py-16"><BookOpen className="absolute -bottom-10 -right-6 size-52 text-[#123f59]/10" strokeWidth={1} /><div className="relative max-w-2xl"><p className="text-xs font-black uppercase tracking-[.22em] text-[#76530c]">Um módulo da C.E.L.C</p><h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Livraria Humberto de Campos</h2><p className="mt-5 text-lg leading-8 text-[#5e531f]">Conhecimento para iluminar a jornada. Acesse o acervo e a gestão da livraria da nossa casa.</p></div><Link href="/livraria" className="relative mt-8 inline-flex shrink-0 items-center gap-3 rounded-full bg-[#123f59] px-7 py-4 font-bold text-white hover:-translate-y-0.5 lg:mt-0">Acessar livraria <ArrowRight className="size-4" /></Link></div></div></section>
        </main>;
}

function Feature({ icon: Icon, title, text }: { icon: typeof Users; title: string; text: string }) { return <div className="flex gap-5 rounded-3xl bg-white/70 p-6"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f2cd68]/30"><Icon className="size-5 text-[#176256]" /></span><div><h3 className="font-serif text-xl">{title}</h3><p className="mt-2 text-sm leading-6 text-[#60767e]">{text}</p></div></div>; }
