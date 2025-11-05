import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

const Index = () => {
  return (
    <div className="font-sans">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
          >
            <source src="/barber-hero-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="bg-black bg-opacity-50 p-8 rounded-lg z-10">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
              BarberLab: Defina seu estilo. Renove sua confiança.
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Onde a técnica apurada e a atenção aos detalhes transformam o corte em uma experiência de confiança.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="default" className="font-bold text-lg">
                Agende seu Horário
              </Button>
            </div>
          </div>
        </section>

        {/* Wrapper for all content below the hero */}
        <div className="relative bg-charcoal-dark">
          {/* Booking Section */}
          <section id="agendamento" className="py-20">
            <div className="container mx-auto text-center">
              <h2 className="text-4xl font-heading font-bold mb-8 text-white">Agende seu Atendimento</h2>
              <div className="max-w-3xl mx-auto bg-black border border-gray-800 p-8 rounded-lg shadow-lg flex flex-col md:flex-row gap-4 items-center">
                <Select>
                  <SelectTrigger className="w-full md:w-1/3 bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Selecione uma Unidade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unidade1">Unidade Centro</SelectItem>
                    <SelectItem value="unidade2">Unidade Bairro</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  type="text"
                  placeholder="Busque por Serviço, Barbeiro ou Data"
                  className="w-full md:w-1/2 bg-gray-800 border-gray-700 text-white"
                />
                <Button variant="default" className="w-full md:w-auto flex items-center gap-2">
                  <Search className="h-4 w-4" /> Buscar Horários
                </Button>
              </div>
            </div>
          </section>

          {/* Products Section */}
          <section id="loja" className="py-20">
            <div className="container mx-auto text-center">
              <h2 className="text-4xl font-heading font-bold mb-12 text-white">Nossos Produtos</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Product Card 1 */}
                <Card className="bg-black border-gray-800 text-left transition-all duration-300 hover:scale-105 hover:border-orange">
                  <CardHeader className="p-0">
                    <img src="/product-pomade.jpg" alt="Pomada Modeladora" className="rounded-t-lg w-full h-64 object-cover" loading="lazy" />
                  </CardHeader>
                  <CardContent className="pt-6">
                    <CardTitle className="font-heading text-orange">Pomada Modeladora</CardTitle>
                    <p className="text-gray-300 mt-2">Fixação forte com acabamento matte.</p>
                    <p className="text-lg font-bold mt-4 text-white">R$ 45,00</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="default" className="w-full">Adicionar ao Carrinho</Button>
                  </CardFooter>
                </Card>
                {/* Product Card 2 */}
                <Card className="bg-black border-gray-800 text-left transition-all duration-300 hover:scale-105 hover:border-orange">
                  <CardHeader className="p-0">
                    <img src="/product-shampoo.jpg" alt="Shampoo Fortificante" className="rounded-t-lg w-full h-64 object-cover" loading="lazy" />
                  </CardHeader>
                  <CardContent className="pt-6">
                    <CardTitle className="font-heading text-orange">Shampoo Fortificante</CardTitle>
                    <p className="text-gray-300 mt-2">Limpeza profunda e fortalecimento dos fios.</p>
                    <p className="text-lg font-bold mt-4 text-white">R$ 55,00</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="default" className="w-full">Adicionar ao Carrinho</Button>
                  </CardFooter>
                </Card>
                {/* Product Card 3 */}
                <Card className="bg-black border-gray-800 text-left transition-all duration-300 hover:scale-105 hover:border-orange">
                  <CardHeader className="p-0">
                    <img src="/product-beard-oil.jpg" alt="Óleo para Barba" className="rounded-t-lg w-full h-64 object-cover" loading="lazy" />
                  </CardHeader>
                  <CardContent className="pt-6">
                    <CardTitle className="font-heading text-orange">Óleo para Barba</CardTitle>
                    <p className="text-gray-300 mt-2">Hidratação e brilho para sua barba.</p>
                    <p className="text-lg font-bold mt-4 text-white">R$ 39,00</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="default" className="w-full">Adicionar ao Carrinho</Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="servicos" className="py-20">
            <div className="container mx-auto text-center">
              <h2 className="text-4xl font-heading font-bold mb-12 text-white">Nossos Serviços</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <div className="bg-black border border-gray-800 p-6 rounded-lg transition-all duration-300 hover:scale-105 hover:border-orange">
                  <img src="/service-haircut.jpg" alt="Cortes" className="w-full h-48 object-cover rounded-md mb-4" loading="lazy" />
                  <h3 className="text-2xl font-heading font-bold mb-2 text-orange">Cortes</h3>
                  <p className="text-gray-300">Do clássico ao moderno, encontre seu estilo perfeito com nossos especialistas. Todos os cortes incluem lavagem, massagem capilar e finalização.</p>
                </div>
                <div className="bg-black border border-gray-800 p-6 rounded-lg transition-all duration-300 hover:scale-105 hover:border-orange">
                  <img src="/service-beard.jpg" alt="Barba e Bigode" className="w-full h-48 object-cover rounded-md mb-4" loading="lazy" />
                  <h3 className="text-2xl font-heading font-bold mb-2 text-orange">Barba e Bigode</h3>
                  <p className="text-gray-300">Tratamentos completos para barba e bigode, incluindo modelagem, hidratação e toalha quente.</p>
                </div>
                <div className="bg-black border border-gray-800 p-6 rounded-lg transition-all duration-300 hover:scale-105 hover:border-orange">
                  <img src="/service-treatment.jpg" alt="Tratamentos Especiais" className="w-full h-48 object-cover rounded-md mb-4" loading="lazy" />
                  <h3 className="text-2xl font-heading font-bold mb-2 text-orange">Tratamentos Especiais</h3>
                  <p className="text-gray-300">Explore nossos serviços extras, como coloração masculina, tratamento capilar e relaxamento.</p>
                </div>
              </div>
              <Button size="lg" variant="outline" className="mt-12">
                Ver Todos os Serviços
              </Button>
            </div>
          </section>

          {/* About Section */}
          <section
            id="carreiras"
            className="py-32 bg-cover bg-center text-center"
          >
            <div className="bg-black bg-opacity-60 py-16">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">
                BarberLab: Mais que um Corte, uma Experiência.
              </h2>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <Button size="lg" variant="outline">
                  Nossa História
                </Button>
                <Button variant="default" size="lg">
                  Faça Parte da Equipe
                </Button>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contato" className="py-20">
            <div className="container mx-auto text-center">
              <h2 className="text-4xl font-heading font-bold mb-4 text-white">Entre em Contato</h2>
              <p className="text-gray-400 max-w-2xl mx-auto mb-12">
                Tem alguma dúvida, sugestão ou quer falar sobre oportunidades? Preencha o formulário abaixo e nossa equipe retornará o mais breve possível.
              </p>
              <div className="max-w-3xl mx-auto bg-black border border-gray-800 p-8 rounded-lg shadow-lg text-left">
                <ContactForm />
              </div>
            </div>
          </section>
          
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default Index;