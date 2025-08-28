import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      {/* Elementos de fundo decorativos */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-25 animate-pulse delay-2000"></div>
      </div>
      
      {/* Header */}
      <header className="glass-card py-5 px-6 md:px-12 w-full relative z-10">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <i className="fas fa-bus text-3xl text-yellow-400 mr-3"></i>
            <h1 className="text-2xl font-bold">Coorpsol <span className="text-yellow-400">Nascente</span></h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="hover:text-yellow-400 transition-colors">Início</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Serviços</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Destinos</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Contato</a>
          </nav>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-6 rounded-full transition-all transform hover:scale-105">
            Reservar Agora
          </button>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="flex-grow flex items-center justify-center py-12 px-4 relative z-10">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Viaje com <span className="text-yellow-400">Conforto</span> e 
              <span className="text-yellow-400"> Segurança</span>
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-gray-100 max-w-3xl mx-auto leading-relaxed">
              Descubra destinos incríveis com nosso serviço de transporte executivo. 
              Conforto premium para até 14 passageiros com pontualidade e excelência.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
              <button
                onClick={() => navigate("/reservas")}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center"
              >
                <i className="fas fa-calendar-check mr-3"></i>
                Fazer Reserva
              </button>
              <button className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 flex items-center justify-center">
                <i className="fas fa-map-marked-alt mr-3"></i>
                Ver Destinos
              </button>
            </div>
            
            <div className="van-animation inline-block mb-12">
              <i className="fas fa-shuttle-van text-8xl text-yellow-400"></i>
            </div>
          </div>
          
          {/* Seção de Destaques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-6xl mx-auto">
            <div className="glass-card feature-card p-8 rounded-2xl transition-all transform hover:-translate-y-2">
              <div className="feature-icon text-5xl text-yellow-400 mb-5">
                <i className="fas fa-couch"></i>
              </div>
              <h3 className="text-2xl font-bold mb-3">Conforto Premium</h3>
              <p className="text-gray-200">Assentos ergonômicos com amplo espaço para pernas e ar-condicionado.</p>
            </div>
            
            <div className="glass-card feature-card p-8 rounded-2xl transition-all transform hover:-translate-y-2">
              <div className="feature-icon text-5xl text-yellow-400 mb-5">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="text-2xl font-bold mb-3">Segurança</h3>
              <p className="text-gray-200">Motoristas experientes e veículos com manutenção em dia para sua tranquilidade.</p>
            </div>
            
            <div className="glass-card feature-card p-8 rounded-2xl transition-all transform hover:-translate-y-2">
              <div className="feature-icon text-5xl text-yellow-400 mb-5">
                <i className="fas fa-clock"></i>
              </div>
              <h3 className="text-2xl font-bold mb-3">Pontualidade</h3>
              <p className="text-gray-200">Comprometidos com a pontualidade para que você chegue no horário certo.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Rodapé */}
      <footer className="glass-card py-8 px-6 mt-12 relative z-10">
        <div className="container mx-auto text-center">
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-2xl hover:text-yellow-400 transition-colors">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="text-2xl hover:text-yellow-400 transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="text-2xl hover:text-yellow-400 transition-colors">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
          <p className="text-gray-200">© 2023 Coorpsol Nascente - Todos os direitos reservados</p>
        </div>
      </footer>

      {/* Incluir Font Awesome para os ícones */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      {/* Estilos personalizados */}
      <style>
        {`
          .glass-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
          }
          
          .feature-icon {
            transition: all 0.3s ease;
          }
          
          .feature-card:hover .feature-icon {
            transform: scale(1.2) rotate(5deg);
            color: #FFD700;
          }
          
          .van-animation {
            animation: float 6s ease-in-out infinite;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(2deg); }
          }
        `}
      </style>
    </div>
  );
}