# 🏥 Doctor Appointment System

Sistema completo de agendamento médico com backend em Python FastAPI e frontend em Next.js.

## 🚀 Funcionalidades

- ✅ **Busca de médicos** por nome e especialidade
- ✅ **Categorias médicas** (Cardiologia, Farmácia, Dentista, Geral)
- ✅ **Página de detalhes** do médico com biografia
- ✅ **Sistema de agendamento** com calendário e horários disponíveis
- ✅ **Formulário de agendamento** completo
- ✅ **Interface responsiva** igual ao design fornecido

## 📋 Pré-requisitos

- Python 3.8+
- Node.js 18+
- PostgreSQL ou Supabase
- npm ou yarn

## 🛠️ Instalação

### 1. Configurar Variáveis de Ambiente

Copie o arquivo de exemplo:
```bash
cp env.example .env
```

Edite o `.env` com suas credenciais do banco:
```env
DATABASE_URL=postgresql://username:password@host:port/database
```

### 2. Configurar Backend (Python)

```bash
# Instalar dependências Python
pip install -r requirements.txt

# Configurar banco de dados
python setup_database.py

# Iniciar servidor backend
python backend/main.py
```

O backend estará rodando em: `http://localhost:8000`

### 3. Configurar Frontend (Next.js)

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O frontend estará rodando em: `http://localhost:3000`

## 📁 Estrutura do Projeto

```
├── backend/                 # Backend Python FastAPI
│   ├── main.py             # Aplicação principal
│   ├── database.py         # Configuração do banco
│   ├── models.py           # Modelos SQLAlchemy
│   └── schemas.py          # Schemas Pydantic
├── database/               # Scripts SQL
│   ├── schema.sql          # Schema inicial
│   └── update_schema_final.sql # Atualizações
├── src/app/               # Frontend Next.js
│   ├── page.tsx           # Página inicial
│   └── doctor/[id]/       # Página de detalhes
├── requirements.txt       # Dependências Python
├── package.json          # Dependências Node.js
└── setup_database.py     # Script de configuração
```

## 🔧 Endpoints da API

### Médicos
- `GET /doctors` - Listar médicos (com filtros)
- `GET /doctors/{id}` - Buscar médico específico
- `POST /doctors` - Criar médico

### Categorias
- `GET /categories` - Listar categorias

### Agendamentos
- `GET /appointments` - Listar agendamentos
- `POST /appointments` - Criar agendamento
- `GET /doctors/{id}/available-times` - Horários disponíveis

## 🎨 Funcionalidades da Interface

1. **Página Inicial**
   - Barra de pesquisa
   - Filtros por categoria
   - Lista de médicos com avaliações
   - Navegação para detalhes

2. **Página de Detalhes**
   - Informações completas do médico
   - Biografia e especialidades
   - Calendário de disponibilidade
   - Horários disponíveis
   - Formulário de agendamento

3. **Sistema de Agendamento**
   - Seleção de data
   - Horários disponíveis
   - Formulário com dados do paciente
   - Confirmação de agendamento

## 🗄️ Banco de Dados

### Tabelas Principais

- **categories**: Categorias médicas (Cardiologia, Dentista, etc.)
- **doctors**: Médicos com descrição e relacionamento com categoria
- **appointments**: Agendamentos com dados do paciente

### Relacionamentos

- `doctors.category_id` → `categories.id`
- `appointments.doctor_id` → `doctors.id`

## 🚀 Deploy

### Backend
```bash
# Usando uvicorn
uvicorn backend.main:app --host 0.0.0.0 --port 8000

# Usando gunicorn (produção)
gunicorn backend.main:app -w 4 -k uvicorn.workers.UvicornWorker
```

### Frontend
```bash
# Build de produção
npm run build

# Iniciar servidor de produção
npm start
```

## 📝 Próximos Passos

- [ ] Adicionar sistema de autenticação
- [ ] Implementar notificações
- [ ] Adicionar upload de imagens
- [ ] Sistema de pagamento
- [ ] Dashboard administrativo

## 🐛 Solução de Problemas

### Erro de Conexão com Banco
- Verifique as credenciais no `.env`
- Confirme se o banco está rodando
- Teste a conexão com `python setup_database.py`

### Frontend não carrega médicos
- Verifique se o backend está rodando na porta 8000
- Confirme se as rotas da API estão funcionando
- Verifique o console do navegador para erros

### Imagens não aparecem
- As imagens serão adicionadas por último conforme solicitado
- Por enquanto, os médicos aparecem com ícones padrão

## 📞 Suporte

Para dúvidas ou problemas, verifique:
1. Logs do backend (`python backend/main.py`)
2. Console do navegador
3. Banco de dados (tabelas criadas corretamente)

---

**Desenvolvido com ❤️ usando FastAPI + Next.js**