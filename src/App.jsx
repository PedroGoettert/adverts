import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { MessageCircle, TrendingUp, Users, Target, BarChart3, Zap, Shield, CheckCircle, ArrowRight, Star, Cpu, Database, Globe, Rocket, Brain, Code, Award, Trophy } from 'lucide-react'
import './App.css'

// Import das imagens dos sócios
import teamPhotoHero from './assets/pasted_file_jxoj6q_image.png'
import certificationPhoto from './assets/WhatsAppImage2025-08-24at20.32.26.jpeg'
import pedroSobralPhoto from './assets/WhatsAppImage2025-09-03at23.47.54.jpeg'

// Logo oficial da Adverts
import advertsLogo from './assets/adverts-logo-clean.png'

// Imagens tecnológicas
import neonInterface from './assets/WE8huw2ELBr0.jpg'
import cyberpunkBg from './assets/7VeDiUZLarhN.jpg'
import dashboardTech from './assets/mcIklIx5a51E.jpg'
import futuristicDash from './assets/uBcAhfzTn35q.jpg'

// Imagens originais para resultados
import leadsImage from './assets/GXHlNweOd61l.jpg'
import socialImage from './assets/6j0ETlA7dec4.png'
import dataImage from './assets/9U2sh9j7vS3J.png'
import resultsImage from './assets/ba2bog79TSqY.jpg'
import teamImage from './assets/L0pdS1ypj14y.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const metodAdverts = [
    { letter: 'A', title: 'Análise', description: 'entendemos seu mercado a fundo', icon: Target, color: 'from-red-500 to-red-600' },
    { letter: 'D', title: 'Dados', description: 'baseamos decisões em métricas reais', icon: Database, color: 'from-blue-500 to-blue-600' },
    { letter: 'V', title: 'Validação', description: 'testamos, otimizamos e validamos', icon: CheckCircle, color: 'from-green-500 to-green-600' },
    { letter: 'E', title: 'Escala', description: 'impulsionamos seu crescimento com segurança', icon: TrendingUp, color: 'from-yellow-500 to-yellow-600' },
    { letter: 'R', title: 'Reconhecimento', description: 'fortalecemos sua marca', icon: Star, color: 'from-red-500 to-red-600' },
    { letter: 'T', title: 'Tech', description: 'aplicamos inovação a seu favor', icon: Cpu, color: 'from-blue-500 to-blue-600' },
    { letter: 'S', title: 'Sustentável', description: 'garantimos crescimento consistente e saudável', icon: Shield, color: 'from-green-500 to-green-600' }
  ]

  const servicos = [
    { title: 'Gestão de Tráfego Pago (Meta Ads e Google Ads)', icon: Target },
    { title: 'Gestão de Redes Sociais', icon: Users },
    { title: 'Criação e Otimização de Sites e OnePages', icon: Code },
    { title: 'Edição de Vídeos Profissionais', icon: Zap },
    { title: 'Design para Criativos', icon: Brain },
    { title: 'Captações de Conteúdo', icon: Globe },
    { title: 'Consultorias e Diagnósticos de Marketing', icon: BarChart3 }
  ]

  const resultados = [
    { title: 'Geração de Leads Qualificados', image: leadsImage, description: 'Atraímos prospects qualificados para seu negócio', metric: '+250%' },
    { title: 'Crescimento de Seguidores', image: socialImage, description: 'Expandimos sua audiência nas redes sociais', metric: '+180%' },
    { title: 'Reconhecimento de Marca', image: dataImage, description: 'Fortalecemos a presença da sua marca no mercado', metric: '+320%' },
    { title: 'Mais movimento no Ponto Presencial', image: resultsImage, description: 'Direcionamos tráfego para sua loja física', metric: '+150%' },
    { title: 'Mais vendas na sua Loja Virtual', image: teamImage, description: 'Otimizamos conversões no seu e-commerce', metric: '+400%' }
  ]

  const certificacoes = [
    { title: 'Certificação Subido PRO Expert', description: 'Reconhecimento como especialistas em tráfego pago e marketing digital', icon: Award },
    { title: 'Parceiros Oficiais Meta Business', description: 'Certificados para gerenciar campanhas no Facebook e Instagram', icon: Trophy },
    { title: 'Google Ads Certified', description: 'Especialistas certificados em Google Ads e Google Analytics', icon: Star },
    { title: 'Formação Contínua', description: 'Sempre atualizados com as últimas tendências e ferramentas do mercado', icon: Rocket }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{fontFamily: 'Horizon, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'}}>
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-red-500/20 to-blue-500/20 rounded-full blur-3xl"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: 'all 0.3s ease-out'
          }}
        ></div>
        <div className="absolute inset-0 opacity-50" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.03\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"1\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-xl border-b border-red-500/20 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <img src={advertsLogo} alt="Adverts Logo" className="h-10 w-auto" />
            <div className="text-2xl font-bold text-white">
              ADVERTS
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {['Sobre', 'Método', 'Serviços', 'Resultados', 'Certificações', 'Contato'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-gray-300 hover:text-red-500 transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          <Button 
            className="md:hidden bg-gradient-to-r from-red-500 to-blue-500"
            variant="ghost"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-red-500/20 backdrop-blur-xl">
            <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {['Sobre', 'Método', 'Serviços', 'Resultados', 'Certificações', 'Contato'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="text-gray-300 hover:text-red-500 transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-block">
                  <Badge className="bg-gradient-to-r from-red-500 to-blue-500 text-white px-4 py-2 text-sm">
                    🚀 INOVAÇÃO E TECNOLOGIA
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <img src={advertsLogo} alt="Adverts Logo" className="h-16 w-auto" />
                  <h1 className="text-6xl lg:text-7xl font-bold text-white">
                    Adverts
                  </h1>
                </div>
                <h2 className="text-3xl lg:text-4xl font-semibold text-gray-300">
                  Agência de Marketing Digital<br />
                  <span style={{color: '#0CA24D'}} className="font-bold">
                    Especialista em Tráfego Pago
                  </span>
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed">
                  Unimos <span style={{color: '#008CDC'}} className="font-semibold">dados</span>, <span style={{color: '#FDB913'}} className="font-semibold">criatividade</span> e <span style={{color: '#FF0000'}} className="font-semibold">tecnologia</span> para transformar seu investimento em vendas, reconhecimento e crescimento sustentável.
                </p>
              </div>
              
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 text-lg rounded-full shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open('https://wa.me/5519971030904', '_blank')}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                AGENDE UMA REUNIÃO
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
              <img 
                src={teamPhotoHero} 
                alt="Bruno e Ariel - Certificação Subido PRO Expert" 
                className="relative rounded-3xl shadow-2xl w-full h-auto border border-red-500/30"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-5xl font-bold" style={{color: '#0CA24D'}}>
              Sobre a Adverts
            </h2>
            
            <div className="space-y-6 text-xl text-gray-300 leading-relaxed">
              <p>
                A Adverts é a união entre a paixão do <span style={{color: '#008CDC'}} className="font-semibold">Bruno</span> por tecnologia e a expertise do <span style={{color: '#FDB913'}} className="font-semibold">Ariel</span> em vendas.
              </p>
              <p className="text-2xl">
                Nossa missão é clara: <span style={{color: '#0CA24D'}} className="font-bold">transformar a presença digital em vendas reais!</span>
              </p>
              <p>
                Enquanto muitos vendem apenas cliques e acessos, aqui entregamos resultados sustentáveis, escaláveis e inteligentes — guiados pelo nosso próprio processo validado:
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Método Adverts */}
      <section id="metodo" className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 mb-16">
            <h2 className="text-5xl font-bold" style={{color: '#0CA24D'}}>
              Método Adverts
            </h2>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto">
              Na Adverts, o crescimento do seu negócio é tratado como um <span style={{color: '#008CDC'}} className="font-semibold">projeto sério</span> — e não como um experimento!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {metodAdverts.map((item, index) => {
              const IconComponent = item.icon
              return (
                <Card key={index} className="bg-gray-900/50 border-gray-700/50 hover:border-red-500/50 transition-all duration-300 group hover:scale-105 backdrop-blur-sm">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-2xl font-bold mx-auto shadow-lg`}>
                      {item.letter}
                    </div>
                    <IconComponent className="h-8 w-8 text-red-500 mx-auto group-hover:text-blue-500 transition-colors" />
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{item.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 mb-16">
            <h2 className="text-5xl font-bold" style={{color: '#0CA24D'}}>
              Nossas Soluções
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {servicos.map((servico, index) => {
              const IconComponent = servico.icon
              return (
                <Card key={index} className="bg-gray-900/50 border-gray-700/50 hover:border-red-500/50 transition-all duration-300 group hover:scale-105 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-r from-red-500 to-blue-500 p-3 rounded-lg">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300 font-medium group-hover:text-white transition-colors">{servico.title}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-gradient-to-r from-red-500 to-blue-500 hover:from-red-600 hover:to-blue-600 px-8 py-4 text-lg rounded-full shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 transform hover:scale-105">
              SAIBA MAIS
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section id="resultados" className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 mb-16">
            <h2 className="text-5xl font-bold" style={{color: '#0CA24D'}}>
              Resultados que falam por si!
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resultados.map((resultado, index) => (
              <Card key={index} className="bg-gray-900/50 border-gray-700/50 hover:border-red-500/50 transition-all duration-300 group hover:scale-105 backdrop-blur-sm overflow-hidden">
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={resultado.image} 
                    alt={resultado.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white font-bold">
                      {resultado.metric}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-red-500 transition-colors">{resultado.title}</h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{resultado.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certificações */}
      <section id="certificacoes" className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 mb-16">
            <h2 className="text-5xl font-bold" style={{color: '#0CA24D'}}>
              Nossas Certificações
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Reconhecidos por nossa expertise e comprometimento com a excelência em marketing digital
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {certificacoes.map((cert, index) => {
                  const IconComponent = cert.icon
                  return (
                    <Card key={index} className="bg-gray-900/50 border-gray-700/50 hover:border-red-500/50 transition-all duration-300 group hover:scale-105 backdrop-blur-sm">
                      <CardContent className="p-6 text-center space-y-4">
                        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-3 rounded-lg w-fit mx-auto">
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-red-500 transition-colors">{cert.title}</h3>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{cert.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-green-500/20 rounded-3xl blur-2xl"></div>
              <img 
                src={certificationPhoto} 
                alt="Certificação Subido PRO Expert - Bruno e Ariel" 
                className="relative rounded-3xl shadow-2xl w-full h-auto border border-yellow-500/30"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"></div>
            </div>
          </div>

          {/* Pedro Sobral Section */}
          <div className="bg-gray-900/30 rounded-3xl p-8 border border-gray-700/50 backdrop-blur-sm">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-2xl blur-xl"></div>
                <img 
                  src={pedroSobralPhoto} 
                  alt="Reconhecimento com Pedro Sobral" 
                  className="relative rounded-2xl shadow-xl w-full h-auto border border-green-500/30"
                />
              </div>
              <div className="space-y-6">
                <h3 className="text-3xl font-bold" style={{color: '#0CA24D'}}>
                  Reconhecimento de Excelência
                </h3>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Nosso trabalho foi reconhecido por <span style={{color: '#0CA24D'}} className="font-semibold">Pedro Sobral</span>, uma das maiores referências em marketing digital no Brasil.
                </p>
                <p className="text-lg text-gray-400">
                  Este reconhecimento reforça nosso compromisso com a qualidade e inovação em todas as estratégias que desenvolvemos para nossos clientes.
                </p>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2">
                    <Trophy className="mr-2 h-4 w-4" />
                    Certificação Expert
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clientes */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8">
            <h2 className="text-5xl font-bold" style={{color: '#0CA24D'}}>
              Conheça os Clientes que atendemos
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
              {[...Array(12)].map((_, index) => (
                <div key={index} className="bg-gray-800/50 border border-gray-700/50 h-16 rounded-lg flex items-center justify-center hover:border-red-500/50 transition-all duration-300 backdrop-blur-sm">
                  <span className="text-gray-500 text-sm">Logo {index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contato" className="py-20 relative z-10">
        <div className="container mx-auto px-4 text-center space-y-8">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-blue-500/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-gray-900/50 border border-gray-700/50 rounded-3xl p-12 backdrop-blur-xl">
              <h2 className="text-5xl font-bold mb-6" style={{color: '#0CA24D'}}>
                A próxima história de sucesso pode ser a sua!
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
                Escolha crescer com quem tem <span style={{color: '#008CDC'}} className="font-semibold">método</span>, <span style={{color: '#FDB913'}} className="font-semibold">visão</span> e <span style={{color: '#FF0000'}} className="font-semibold">paixão</span> pelo que faz.
                Conte com a Adverts para impulsionar seus resultados e fazer sua marca ser lembrada.
              </p>
              
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-12 py-6 text-xl rounded-full shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open('https://wa.me/5519971030904', '_blank')}
              >
                <MessageCircle className="mr-3 h-6 w-6" />
                QUERO CRESCER
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 relative z-10 border-t border-gray-800/50">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src={advertsLogo} alt="Adverts Logo" className="h-8 w-auto" />
            <div className="text-2xl font-bold text-white">
              ADVERTS
            </div>
          </div>
          <p className="text-gray-500">
            © 2024 Adverts - Agência de Marketing Digital. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

