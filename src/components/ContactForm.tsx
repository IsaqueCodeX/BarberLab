import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const ContactForm = () => {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-white">Nome</Label>
          <Input id="name" placeholder="Seu nome completo" className="bg-gray-800 border-gray-700 text-white focus:ring-orange focus:border-orange" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-white">Email</Label>
          <Input id="email" type="email" placeholder="seu@email.com" className="bg-gray-800 border-gray-700 text-white focus:ring-orange focus:border-orange" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="subject" className="text-white">Assunto</Label>
        <Input id="subject" placeholder="Sobre o que você quer falar?" className="bg-gray-800 border-gray-700 text-white focus:ring-orange focus:border-orange" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className="text-white">Mensagem</Label>
        <Textarea id="message" placeholder="Digite sua mensagem aqui..." className="bg-gray-800 border-gray-700 text-white min-h-[150px] focus:ring-orange focus:border-orange" />
      </div>
      <Button type="submit" className="w-full font-bold text-lg" size="lg">
        Enviar Mensagem
      </Button>
    </form>
  );
};