import { useState, useEffect, useRef } from 'react'

const PIPELINE_STEPS = [
  {
    id: 'git',
    name: '1. Git Push',
    desc: 'Código enviado ao GitHub',
    badge: 'Code Commit',
    logs: [
      '[SYSTEM] Iniciando simulação de push...',
      '[GIT] git add .',
      '[GIT] git commit -m "feat: alteração visual no título da aplicação"',
      '[GIT] git push origin main',
      '[GIT] Enumerando objetos: 5, concluído.',
      '[GIT] Contagem de objetos: 100% (5/5), concluído.',
      '[GIT] Delta compressão usando até 8 threads.',
      '[GIT] Enviando para https://github.com/AlisonSechini/VulnerableLabs-Etapa-2.git',
      '[GIT] Branch main atualizada: f49a8b2..effd27c'
    ]
  },
  {
    id: 'ci',
    name: '2. GitHub CI',
    desc: 'Docker Build & Push',
    badge: 'GitHub Actions',
    logs: [
      '[CI] Workflow acionado por evento PUSH na branch main.',
      '[CI] Executando Job: build-and-push',
      '[CI] Passo: Checkout do código-fonte...',
      '[CI] Passo: Autenticando no Docker Hub com secrets.DOCKER_USERNAME...',
      '[CI] Login bem-sucedido!',
      '[CI] Passo: Construindo imagem Docker (multi-stage: Node + Nginx)...',
      '[CI] Image ID: sha256:7a9228fb9a888c34f3...',
      '[CI] Passo: Enviando imagem para Docker Hub...',
      '[CI] Envio concluído: docker.io/alisonsechini/react-devops-app:latest'
    ]
  },
  {
    id: 'docker',
    name: '3. Docker Hub',
    desc: 'Registro do Container',
    badge: 'Registry',
    logs: [
      '[DOCKER] Nova imagem recebida na prateleira!',
      '[DOCKER] Tag: latest',
      '[DOCKER] Status: Pronta para distribuição.',
      '[DOCKER] Tamanho comprimido: ~28.5 MB',
      '[DOCKER] Camadas verificadas e livres de vulnerabilidades.'
    ]
  },
  {
    id: 'cd',
    name: '4. GitHub CD',
    desc: 'Azure Deploy Web App',
    badge: 'GitHub Actions',
    logs: [
      '[CD] Executando Job: deploy-to-azure',
      '[CD] Passo: Autenticando no Azure via Perfil de Publicação (Publish Profile)...',
      '[CD] Autenticação básica SCM concluída com sucesso.',
      '[CD] Passo: Implantando contêiner docker no Azure App Service...',
      '[CD] Chamando API de implantação do Azure Kudu...',
      '[CD] Implantação recebida e processada com sucesso no App Service.',
      '[CD] Atualizando URL final: https://alison-devops-app.azurewebsites.net'
    ]
  },
  {
    id: 'azure',
    name: '5. Azure App',
    desc: 'Aplicação Online',
    badge: 'Azure App Service',
    logs: [
      '[AZURE] Iniciando novo contêiner docker...',
      '[AZURE] Nginx inicializado com sucesso na porta 80.',
      '[AZURE] Verificação de integridade (Healthcheck): OK (200).',
      '[AZURE] Aplicação DevOps online e atualizada!',
      '[AZURE] Novo título aplicado: '
    ]
  }
];

function App() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  
  // App variables that user can edit to see simulated "hot reload / deploy"
  const [appTitle, setAppTitle] = useState('Esteira DevOps - Grupo Unipar');
  const [deployedTitle, setDeployedTitle] = useState('Esteira DevOps - Grupo Unipar');
  const [bgColor, setBgColor] = useState('#0b0c16');
  const [deployedBgColor, setDeployedBgColor] = useState('#0b0c16');

  const consoleEndRef = useRef(null);

  useEffect(() => {
    // Load initial logs for Git step
    setSimulationLogs(PIPELINE_STEPS[0].logs);
  }, []);

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [simulationLogs]);

  const selectStep = (index) => {
    if (isSimulating) return; // block during running simulation
    setActiveStepIndex(index);
    if (index === 4) {
      // Append appTitle to azure logs
      const customLogs = [...PIPELINE_STEPS[4].logs];
      customLogs[4] = `[AZURE] Novo título aplicado: "${deployedTitle}"`;
      setSimulationLogs(customLogs);
    } else {
      setSimulationLogs(PIPELINE_STEPS[index].logs);
    }
  };

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStepIndex(0);
    setSimulationLogs([]);
    
    let currentStep = 0;
    let logIndex = 0;
    
    const runLogs = () => {
      const step = PIPELINE_STEPS[currentStep];
      let stepLogs = [...step.logs];
      if (currentStep === 4) {
        stepLogs[4] = `[AZURE] Novo título aplicado: "${appTitle}"`;
      }
      
      const interval = setInterval(() => {
        if (logIndex < stepLogs.length) {
          setSimulationLogs(prev => [...prev, stepLogs[logIndex]]);
          logIndex++;
        } else {
          clearInterval(interval);
          
          // Move to next step or finish
          if (currentStep < 4) {
            currentStep++;
            setActiveStepIndex(currentStep);
            logIndex = 0;
            setTimeout(runLogs, 800); // short delay between steps
          } else {
            setIsSimulating(false);
            setDeployedTitle(appTitle);
            setDeployedBgColor(bgColor);
          }
        }
      }, 300); // log line print delay
    };
    
    runLogs();
  };

  return (
    <>
      {/* Header */}
      <header className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' }}></div>
          <span style={{ fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#10b981' }}>
            Esteira Conectada (Azure CD Ativo)
          </span>
        </div>
        <div>
          <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Atividade DevOps: Entrega Contínua (CD)</h4>
        </div>
      </header>

      {/* Main Showcase */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center' }}>
        <h1>Conector de Entrega Contínua (CD)</h1>
        <p style={{ maxWidth: '720px', margin: '0 auto', fontSize: '1.1rem' }}>
          Esta página representa o painel de controle e monitoramento da esteira de automação.
          Qualquer alteração empurrada via Git dispara o build automático e a implantação direta no Azure App Service!
        </p>
      </section>

      {/* Conveyor Belt Widget */}
      <section className="glass-card conveyor-belt-container">
        <h3 style={{ fontSize: '1.25rem', color: '#fff', textAlign: 'left', marginBottom: '0.5rem' }}>Pipeline de Integração & Entrega Contínua (CI/CD)</h3>
        
        <div className="conveyor-track"></div>
        
        <div className="conveyor-steps">
          {PIPELINE_STEPS.map((step, idx) => {
            let statusClass = 'idle';
            if (activeStepIndex === idx) {
              statusClass = isSimulating ? 'active' : 'pending';
            } else if (activeStepIndex > idx) {
              statusClass = 'success';
            }
            
            return (
              <div 
                key={step.id} 
                className={`conveyor-step ${statusClass}`}
                onClick={() => selectStep(idx)}
                style={{ cursor: isSimulating ? 'not-allowed' : 'pointer' }}
              >
                <div className="step-node">
                  {statusClass === 'success' ? '✓' : idx + 1}
                </div>
                <div className="step-card">
                  <div className="step-title">{step.name}</div>
                  <div className={`step-status ${statusClass}`}>
                    {statusClass === 'success' ? 'Concluído' : statusClass === 'active' ? 'Processando' : statusClass === 'pending' ? 'Foco atual' : 'Aguardando'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Simulator Control & Logs Console */}
      <section className="simulator-panel">
        {/* Left Actions column */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: '#fff' }}>Simulador Local da Esteira</h3>
          <p style={{ fontSize: '0.9rem' }}>
            Selecione uma das etapas do pipeline acima para inspecionar os logs do servidor em tempo real ou execute uma simulação completa abaixo.
          </p>

          <div className="action-buttons">
            {PIPELINE_STEPS.map((step, idx) => (
              <button
                key={step.id}
                onClick={() => selectStep(idx)}
                disabled={isSimulating}
                className={`btn-devops ${activeStepIndex === idx ? 'active' : ''}`}
              >
                <span>{step.name}</span>
                <span className="badge-status">{step.badge}</span>
              </button>
            ))}
          </div>

          <button 
            onClick={runSimulation} 
            disabled={isSimulating}
            className="btn-primary" 
            style={{ 
              marginTop: '0.5rem', 
              padding: '1rem', 
              fontSize: '1.05rem',
              background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
              boxShadow: '0 4px 15px rgba(168, 85, 247, 0.3)'
            }}
          >
            {isSimulating ? 'Executando Esteira...' : 'Simular Ciclo CI/CD Completo'}
          </button>
        </div>

        {/* Right Logs Terminal Column */}
        <div className="console-logs-wrapper">
          <div className="console-header">
            <div className="console-dots">
              <div className="console-dot red"></div>
              <div className="console-dot yellow"></div>
              <div className="console-dot green"></div>
            </div>
            <div className="console-title">terminal - pipeline_logs.sh</div>
            <div style={{ width: '38px' }}></div>
          </div>
          <div className="console-body">
            {simulationLogs.length === 0 ? (
              <div className="log-line info">Iniciando simulador... Clique em um passo ou execute o ciclo completo.</div>
            ) : (
              simulationLogs.map((log, idx) => {
                let logClass = 'info';
                if (log.startsWith('[GIT]')) logClass = 'cmd';
                else if (log.includes('concluído') || log.includes('sucesso') || log.includes('bem-sucedido') || log.includes('OK')) logClass = 'success';
                else if (log.includes('Erro') || log.includes('falha')) logClass = 'error';
                
                return (
                  <div key={idx} className={`log-line ${logClass}`}>
                    {log}
                  </div>
                );
              })
            )}
            <div ref={consoleEndRef}></div>
          </div>
        </div>
      </section>

      {/* Test of Fire & Simulated Web App View */}
      <section className="glass-card preview-card">
        <h3 style={{ fontSize: '1.25rem', color: '#fff', textAlign: 'left' }}>Passo 4: O Teste de Fogo! (Visualizador Online no Azure)</h3>
        <p style={{ fontSize: '0.9rem', textAlign: 'left' }}>
          Para validar o funcionamento da sua esteira, altere o título e cor no formulário abaixo, e clique em "Simular Ciclo CI/CD Completo". 
          Ao final do deploy, as alterações serão refletidas em tempo real no nosso contêiner simulado do Azure App Service!
        </p>

        <div className="app-settings-form">
          <input 
            type="text" 
            value={appTitle} 
            onChange={(e) => setAppTitle(e.target.value)} 
            placeholder="Mude o título da página..."
            className="input-text"
            disabled={isSimulating}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Cor de Fundo:</span>
            <input 
              type="color" 
              value={bgColor} 
              onChange={(e) => setBgColor(e.target.value)} 
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', width: '36px', height: '36px' }}
              disabled={isSimulating}
            />
          </div>
        </div>

        <div className="site-preview-container">
          <div className="site-preview-header">
            <div style={{ display: 'flex', gap: '5px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }}></div>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }}></div>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }}></div>
            </div>
            <div className="preview-address-bar">
              <span>https://alison-devops-app.azurewebsites.net</span>
              <span style={{ color: '#10b981', fontWeight: '700' }}>● ONLINE (CONTAINER)</span>
            </div>
          </div>
          <div className="site-preview-content" style={{ backgroundColor: deployedBgColor }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#fff' }}>{deployedTitle}</h2>
            <p style={{ color: '#9ca3af' }}>Esta aplicação foi publicada de forma 100% automatizada via GitHub Actions.</p>
            <div className="badge-classroom" style={{ marginTop: '1rem' }}>Servidor Atualizado com Sucesso!</div>
          </div>
        </div>
      </section>

      {/* Guide/Tutorial segment for submission reference */}
      <section className="tutorial-section">
        {/* Step 1 */}
        <div className="glass-card tutorial-card">
          <div>
            <div className="tutorial-step-header">
              <div className="tutorial-number">1</div>
              <h4 className="tutorial-title">Habilitar SCM no Azure</h4>
            </div>
            <p style={{ fontSize: '0.85rem' }}>
              Acesse o Azure Portal &gt; seu App Service &gt; <strong>Configuration</strong> &gt; <strong>General settings</strong>. 
              Ative <strong>SCM Basic Auth Publishing Credentials</strong> e clique em Save. 
              Volte em <strong>Overview</strong> e faça o <strong>Download publish profile</strong>.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="glass-card tutorial-card">
          <div>
            <div className="tutorial-step-header">
              <div className="tutorial-number">2</div>
              <h4 className="tutorial-title">GitHub Secrets</h4>
            </div>
            <p style={{ fontSize: '0.85rem' }}>
              No seu repositório no GitHub, vá em <strong>Settings</strong> &gt; <strong>Secrets and variables</strong> &gt; <strong>Actions</strong>.
              Crie um novo segredo do repositório chamado:
            </p>
            <div className="code-box">AZURE_WEBAPP_PUBLISH_PROFILE</div>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
              Cole todo o conteúdo XML do arquivo do Perfil de Publicação que você baixou.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="glass-card tutorial-card">
          <div>
            <div className="tutorial-step-header">
              <div className="tutorial-number">3</div>
              <h4 className="tutorial-title">Itens de Entrega</h4>
            </div>
            <p style={{ fontSize: '0.85rem' }}>
              Para submeter no Classroom, certifique-se de recolher:
            </p>
            <ul style={{ fontSize: '0.8rem', paddingLeft: '1.25rem', marginTop: '0.5rem', textAlign: 'left' }}>
              <li>URL pública (<em>.azurewebsites.net</em>)</li>
              <li>Link do repositório GitHub</li>
              <li>Print 1: Pipeline do GitHub Actions verde (sucesso)</li>
              <li>Print 2: Aba Overview do App Service no Azure</li>
              <li>Print 3 e 4: O site antes e depois do deploy</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p style={{ fontSize: '0.8rem' }}>
          Desenvolvido com ❤️ para a atividade de Entrega Contínua (CD) - GitHub Actions & Azure Web App
        </p>
      </footer>
    </>
  )
}

export default App
