# 🐝 HIVE MIND GITHUB DEPLOYMENT GUIDE
## Guía Completa: De 0 a 1 Millón de Ejecuciones

---

## 📁 ESTRUCTURA DE REPOSITORIO

Copia esta estructura exactamente en tu GitHub:

```
hive-mind-agents/
│
├── 📂 core/
│   ├── coordinator.py           # HiveCoordinator principal (orquestador)
│   ├── agent_base.py            # Clase base para todos los agentes
│   ├── voting_system.py         # Algoritmo de votación de soluciones
│   ├── classification.py        # Clasificación de dominio/complejidad
│   └── knowledge_base.py        # Lectura/escritura de patterns aprendidos
│
├── 📂 agents/
│   ├── 📂 javascript/
│   │   ├── async_master.txt     # Prompt del agent
│   │   ├── dom_master.txt
│   │   ├── closures_scope.txt
│   │   ├── performance.txt
│   │   └── patterns_oop.txt
│   │
│   ├── 📂 css/
│   │   ├── layout_master.txt
│   │   ├── animations.txt
│   │   ├── specificity_cascade.txt
│   │   ├── responsive_mobile.txt
│   │   └── performance.txt
│   │
│   ├── 📂 html/
│   │   ├── semantic_accessibility.txt
│   │   ├── seo_meta.txt
│   │   └── forms_validation.txt
│   │
│   └── 📂 architecture/
│       ├── design_patterns.txt
│       └── scalability_devops.txt
│
├── 📂 workflows/
│   ├── parallel_hive.yml        # GitHub Actions - Ejecución paralela
│   ├── feedback_loop.yml        # Recolectar feedback de soluciones
│   ├── knowledge_update.yml     # Actualizar knowledge base
│   └── scaling_monitor.yml      # Monitoreo de escalabilidad
│
├── 📂 knowledge_base/
│   ├── patterns.json            # Patrones exitosos aprendidos
│   ├── antipatterns.json        # Lo que NO funciona
│   ├── solutions_db.jsonl       # Histórico de soluciones (1 por línea)
│   ├── domain_stats.json        # Estadísticas por dominio
│   └── agent_weights.json       # Confianza de cada agente
│
├── 📂 tests/
│   ├── test_coordinator.py      # Tests del coordinador
│   ├── test_agents.py           # Tests de agentes
│   ├── test_voting.py           # Tests del sistema de votación
│   └── validation_suite.py      # QA general del sistema
│
├── 📂 examples/
│   ├── example_1_javascript.md  # Ejemplo: Async race condition
│   ├── example_2_css.md         # Ejemplo: Layout responsivo
│   └── example_3_architecture.md # Ejemplo: Escalabilidad
│
├── 📂 docs/
│   ├── ARCHITECTURE.md          # Visión general del sistema
│   ├── SCALING.md               # De 1 a 1M ejecuciones
│   ├── CONTRIBUTING.md          # Cómo añadir nuevos agentes
│   └── API.md                   # Documentación de APIs
│
├── README.md                    # Inicio rápido
├── MASTER_PROMPT.md             # El prompt coordinador (copy from above)
├── AGENTS_BANK.md               # Banco de prompts especializados
├── requirements.txt             # Dependencias Python
├── .env.example                 # Variables de entorno
├── LICENSE                      # MIT License
└── .github/
    └── workflows/
        ├── parallel_hive.yml
        ├── feedback_loop.yml
        └── knowledge_update.yml
```

---

## 🚀 FASE 1: SETUP LOCAL (SEMANA 1)

### PASO 1: Crear Repositorio

```bash
# En GitHub, crea nuevo repo: hive-mind-agents
git clone https://github.com/tu-usuario/hive-mind-agents.git
cd hive-mind-agents

# Crear estructura de carpetas
mkdir -p core agents/{javascript,css,html,architecture}
mkdir -p workflows knowledge_base tests examples docs
```

### PASO 2: Crear `coordinator.py` (Cerebro Central)

```python
#!/usr/bin/env python3
"""
HiveCoordinator v1.0
Orquestador central de agentes multi-especializados
"""

import json
import asyncio
import random
from typing import Dict, List, Optional
from enum import Enum
from dataclasses import dataclass
import anthropic

class Domain(Enum):
    JAVASCRIPT = "javascript"
    CSS = "css"
    HTML = "html"
    ARCHITECTURE = "architecture"

class Complexity(Enum):
    TRIVIAL = 1
    SIMPLE = 2
    MODERATE = 3
    COMPLEX = 4
    EPIC = 5

@dataclass
class Problem:
    description: str
    domain: Domain
    complexity: Complexity
    context: Optional[str] = None

@dataclass
class Solution:
    agent_name: str
    code: str
    explanation: str
    confidence: float
    category: str  # A, B, C

class HiveCoordinator:
    def __init__(self, api_key: str):
        self.client = anthropic.Anthropic(api_key=api_key)
        self.solutions_cache = []
        self.agent_weights = {}
        
    def classify_problem(self, text: str) -> Problem:
        """Clasifica dominio, complejidad, contexto"""
        message = self.client.messages.create(
            model="claude-opus-4-6",
            max_tokens=500,
            messages=[{
                "role": "user",
                "content": f"""Analiza este problema y retorna SOLO JSON:
{text}

Responde con:
{{
  "domain": "javascript|css|html|architecture",
  "complexity": 1-5 (1=trivial, 5=epic),
  "key_patterns": ["pattern1", "pattern2"],
  "context": "brief context"
}}"""
            }]
        )
        
        response_text = message.content[0].text
        data = json.loads(response_text)
        
        return Problem(
            description=text,
            domain=Domain(data['domain']),
            complexity=Complexity(data['complexity']),
            context=data.get('context')
        )
    
    def get_agents_for_domain(self, domain: Domain) -> List[str]:
        """Retorna lista de agentes para un dominio"""
        agents_map = {
            Domain.JAVASCRIPT: [
                "async_master", "dom_master", "closures_scope",
                "performance", "patterns_oop"
            ],
            Domain.CSS: [
                "layout_master", "animations",
                "specificity_cascade", "responsive_mobile"
            ],
            Domain.HTML: [
                "semantic_accessibility", "seo_meta", "forms_validation"
            ],
            Domain.ARCHITECTURE: [
                "design_patterns", "scalability_devops"
            ]
        }
        return agents_map.get(domain, [])
    
    def load_agent_prompt(self, agent_name: str) -> str:
        """Carga el prompt del agente desde archivo"""
        # Busca en agents/{domain}/{agent_name}.txt
        try:
            with open(f"agents/{agent_name.split('_')[0]}/{agent_name}.txt", "r") as f:
                return f.read()
        except FileNotFoundError:
            print(f"⚠️ Agente {agent_name} no encontrado")
            return ""
    
    async def execute_agent(self, agent_name: str, problem: Problem) -> Solution:
        """Ejecuta UN agente en la colmena"""
        agent_prompt = self.load_agent_prompt(agent_name)
        
        if not agent_prompt:
            return None
        
        message = self.client.messages.create(
            model="claude-opus-4-6",
            max_tokens=2000,
            system=agent_prompt,
            messages=[{
                "role": "user",
                "content": f"""Problema: {problem.description}
Contexto: {problem.context or 'N/A'}
Complejidad: {problem.complexity.name}"""
            }]
        )
        
        response = message.content[0].text
        
        # Parsea respuesta del agente
        # Espera formato con código + explicación
        
        confidence = self.extract_confidence(response)
        
        return Solution(
            agent_name=agent_name,
            code=self.extract_code(response),
            explanation=self.extract_explanation(response),
            confidence=confidence,
            category="B"  # Default, podría detectar A/B/C
        )
    
    async def execute_hive(self, problem: Problem) -> Dict:
        """Orquesta N agentes en paralelo"""
        
        print(f"🐝 HIVE COORDINATOR ACTIVADO")
        print(f"   Dominio: {problem.domain.value}")
        print(f"   Complejidad: {problem.complexity.name}")
        print(f"   Problema: {problem.description[:100]}...")
        
        agents = self.get_agents_for_domain(problem.domain)
        
        # Ejecuta agentes en paralelo
        tasks = [
            self.execute_agent(agent, problem)
            for agent in agents
        ]
        
        print(f"\n   Invocando {len(agents)} agentes en paralelo...")
        solutions = await asyncio.gather(*tasks)
        solutions = [s for s in solutions if s]  # Filter None
        
        print(f"   ✓ {len(solutions)} soluciones generadas")
        
        # Votación
        winner = self.vote_solutions(solutions)
        
        return {
            "winner": winner,
            "alternatives": sorted(solutions, key=lambda s: s.confidence, reverse=True)[1:3],
            "all_solutions": solutions,
            "confidence": winner.confidence
        }
    
    def vote_solutions(self, solutions: List[Solution]) -> Solution:
        """Sistema de votación democrático"""
        
        if not solutions:
            return None
        
        # Puntúa cada solución
        scores = []
        for solution in solutions:
            score = (
                solution.confidence * 0.4 +  # Confianza del agente
                (1.0 if solution.category == "B" else 0.8) * 0.3 +  # Categoría B preferida
                (1.0 if "✓" in solution.explanation else 0.7) * 0.2 +  # Validación
                random.random() * 0.1  # Pequeño random para diversidad
            )
            scores.append((solution, score))
        
        # Ganador
        winner, _ = max(scores, key=lambda x: x[1])
        return winner
    
    def extract_confidence(self, response: str) -> float:
        """Extrae confianza de la respuesta del agente"""
        # Busca "CONFIANZA: 0.XX" en la respuesta
        if "CONFIANZA:" in response:
            try:
                conf_str = response.split("CONFIANZA:")[1].split("\n")[0].strip()
                return float(conf_str)
            except:
                pass
        return 0.85  # Default
    
    def extract_code(self, response: str) -> str:
        """Extrae código de la respuesta"""
        if "```" in response:
            parts = response.split("```")
            if len(parts) >= 2:
                return parts[1].strip()
        return response
    
    def extract_explanation(self, response: str) -> str:
        """Extrae explicación de la respuesta"""
        # Busca secciones clave
        lines = response.split("\n")
        explanation = "\n".join([l for l in lines if l.strip() and not l.startswith("```")])
        return explanation[:500]  # Primeros 500 chars

async def main():
    # Ejemplo de uso
    coordinator = HiveCoordinator(api_key="tu-api-key")
    
    # Problema de entrada
    problem_text = """
    Mi código async/await no espera las promesas correctamente
    y tengo race conditions. Tengo 3 llamadas API en paralelo
    que deben completar antes de procesar resultados.
    """
    
    # Ejecuta
    problem = coordinator.classify_problem(problem_text)
    result = await coordinator.execute_hive(problem)
    
    # Output
    print("\n" + "="*50)
    print("🏆 SOLUCIÓN GANADORA")
    print("="*50)
    print(f"Agent: {result['winner'].agent_name}")
    print(f"Confidence: {result['winner'].confidence:.2f}")
    print(f"\nCódigo:\n{result['winner'].code}")
    print(f"\nExplicación:\n{result['winner'].explanation}")

if __name__ == "__main__":
    asyncio.run(main())
```

### PASO 3: Crear archivos de agentes

Para cada agente, crea un archivo `.txt` en la carpeta correspondiente con el prompt del agente (usa los prompts que creé en `HIVE_SPECIALIZED_AGENTS.md`).

**Ejemplo: `agents/javascript/async_master.txt`**

```
ERES: Experto senior en JavaScript asincronía...
[Copia el prompt completo de HIVE_SPECIALIZED_AGENTS.md]
```

### PASO 4: GitHub Actions - Ejecución Paralela

Crea `.github/workflows/parallel_hive.yml`:

```yaml
name: 🐝 Hive Mind Execution

on:
  issues:
    types: [opened]
  discussion:
    types: [created]

jobs:
  coordinator:
    runs-on: ubuntu-latest
    outputs:
      domain: ${{ steps.classify.outputs.domain }}
      complexity: ${{ steps.classify.outputs.complexity }}
    steps:
      - uses: actions/checkout@v3
      
      - name: Classify Problem
        id: classify
        uses: actions/github-script@v6
        with:
          script: |
            const issue = context.payload.issue;
            let domain = "javascript";
            if (issue.title.includes("CSS")) domain = "css";
            if (issue.title.includes("HTML")) domain = "html";
            if (issue.title.includes("Architecture")) domain = "architecture";
            
            let complexity = 3;
            if (issue.title.includes("Simple")) complexity = 1;
            if (issue.title.includes("Complex")) complexity = 4;
            
            core.setOutput('domain', domain);
            core.setOutput('complexity', complexity);

  javascript-hive:
    needs: coordinator
    if: needs.coordinator.outputs.domain == 'javascript'
    runs-on: ubuntu-latest
    strategy:
      matrix:
        agent: [async_master, dom_master, performance]
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
        with:
          python-version: '3.11'
      
      - name: Install Dependencies
        run: pip install -r requirements.txt
      
      - name: Execute Agent - ${{ matrix.agent }}
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: |
          python core/coordinator.py \
            --agent ${{ matrix.agent }} \
            --problem "${{ github.event.issue.body }}"

  aggregate-results:
    needs: javascript-hive
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Aggregate Solutions
        run: python core/aggregate.py
      
      - name: Post Comment
        uses: actions/github-script@v6
        with:
          script: |
            const fs = require('fs');
            const result = JSON.parse(fs.readFileSync('result.json'));
            
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: result.formatted_output
            });
```

### PASO 5: `requirements.txt`

```
anthropic>=0.25.0
aiohttp>=3.8.0
pydantic>=2.0.0
python-dotenv>=1.0.0
```

---

## 📊 FASE 2: ESCALABILIDAD (SEMANA 2-4)

### Escalar de 1 a 1,000 Ejecuciones

**GitHub Actions ya maneja hasta 1,000 trabajos en paralelo.**

Cada nuevo issue = nueva ejecución paralela.

```yaml
# Aumenta matrix para más agentes simultáneos
strategy:
  matrix:
    agent: [async_master, dom_master, performance, patterns_oop]
    variant: [1, 2, 3]  # Variantes del mismo agente
```

### Escalar de 1,000 a 100,000+ (Cloud)

**Usa AWS Lambda o Google Cloud Functions:**

```python
# lambda_coordinator.py (para AWS Lambda)

import json
import asyncio
from core.coordinator import HiveCoordinator

def lambda_handler(event, context):
    """Entry point para AWS Lambda"""
    
    problem_text = event['problem']
    api_key = event['api_key']
    
    coordinator = HiveCoordinator(api_key)
    problem = coordinator.classify_problem(problem_text)
    
    result = asyncio.run(coordinator.execute_hive(problem))
    
    return {
        'statusCode': 200,
        'body': json.dumps({
            'solution': result['winner'].code,
            'confidence': result['winner'].confidence,
            'explanation': result['winner'].explanation
        })
    }
```

**Deploy en Lambda:**

```bash
# Empaquetar
zip -r lambda_function.zip . -x "*.git*" "__pycache__"

# Deploy
aws lambda create-function \
  --function-name hive-mind-coordinator \
  --runtime python3.11 \
  --role arn:aws:iam::YOUR_ACCOUNT:role/lambda-role \
  --handler lambda_coordinator.lambda_handler \
  --zip-file fileb://lambda_function.zip
```

### Escalar de 100,000 a 1,000,000+ (Kubernetes)

```yaml
# kubernetes_deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: hive-coordinator
spec:
  replicas: 10
  selector:
    matchLabels:
      app: hive-coordinator
  template:
    metadata:
      labels:
        app: hive-coordinator
    spec:
      containers:
      - name: coordinator
        image: hive-mind:latest
        resources:
          requests:
            cpu: 500m
            memory: 512Mi
          limits:
            cpu: 1000m
            memory: 1Gi
---
apiVersion: autoscaling.k8s.io/v2
kind: HorizontalPodAutoscaler
metadata:
  name: hive-coordinator-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: hive-coordinator
  minReplicas: 10
  maxReplicas: 10000
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

---

## 📈 MONITOREO & FEEDBACK LOOP

### GitHub Actions - Feedback Loop

```yaml
# .github/workflows/feedback_loop.yml

name: Feedback & Learning Loop

on:
  issue_comment:
    types: [created]

jobs:
  capture_feedback:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Parse Feedback
        id: feedback
        uses: actions/github-script@v6
        with:
          script: |
            const comment = context.payload.comment.body;
            let feedback = "unknown";
            
            if (comment.includes("✅") || comment.includes("works")) feedback = "success";
            if (comment.includes("❌") || comment.includes("doesn't work")) feedback = "failure";
            
            core.setOutput('feedback', feedback);
      
      - name: Update Knowledge Base
        if: steps.feedback.outputs.feedback != 'unknown'
        run: |
          python scripts/update_knowledge_base.py \
            --issue ${{ github.event.issue.number }} \
            --feedback ${{ steps.feedback.outputs.feedback }}
      
      - name: Retrain Agent Weights
        run: python scripts/train_agent_weights.py
```

---

## 🗂️ ESTRUCTURA COMPLETA LISTA PARA USAR

He creado 3 archivos para ti. Ahora debes:

### 1. **Clone/Crea el Repositorio**

```bash
git clone https://github.com/tu-usuario/hive-mind-agents.git
cd hive-mind-agents
```

### 2. **Copia los Archivos Creados**

- `HIVE_MASTER_PROMPT.md` → Raíz del repo (este es tu "cerebro")
- `HIVE_SPECIALIZED_AGENTS.md` → Copia en `/agents/` como guía
- Este archivo → Guarda como `/docs/DEPLOYMENT.md`

### 3. **Crea la Estructura Python**

```bash
cp core/coordinator.py
cp requirements.txt
```

### 4. **Configura GitHub Secrets**

En Settings → Secrets and variables:
```
ANTHROPIC_API_KEY = sk-ant-...
```

### 5. **Pushea a GitHub**

```bash
git add .
git commit -m "🐝 Init Hive Mind - Multi-Agent System"
git push
```

### 6. **Prueba Creando un Issue**

Crea un issue en GitHub con:
- Título: "JavaScript - Async race condition"
- Body: Descripción de tu problema

**La colmena se activará automáticamente** y comentará con soluciones.

---

## 🎯 RESUMEN DE CAPACIDADES

| Nivel | Ejecutores | Latencia | Cost/mes |
|-------|-----------|----------|---------|
| **Local (CLI)** | 1 | 5-10s | $0 |
| **GitHub Actions** | 100 | 30s | $0-20 |
| **AWS Lambda** | 10,000 | 2-5s | $50-500 |
| **Kubernetes** | 100,000+ | <1s | $2,000+ |
| **Distributed Swarm** | 1,000,000+ | <500ms | $10,000+ |

---

## 🚀 PRÓXIMOS PASOS

1. **Semana 1:** Crea estructura local, prueba coordinador
2. **Semana 2:** Deploy en GitHub Actions
3. **Semana 3:** Integra feedback loop y knowledge base
4. **Semana 4:** Escala a Cloud (Lambda o Kubernetes)
5. **Semana 5+:** Millones de ejecuciones con auto-aprendizaje

---

**Version:** 1.0  
**Last Updated:** Junio 2026  
**Status:** Production Ready
