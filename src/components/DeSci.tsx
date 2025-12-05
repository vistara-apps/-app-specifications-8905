import { useState } from 'react'
import { Microscope, Cpu, Database, TrendingUp, Clock } from 'lucide-react'

interface DeSciProject {
  id: string
  name: string
  description: string
  type: 'compute' | 'data'
  reward: string
  participants: number
  progress: number
}

export default function DeSci() {
  const [projects] = useState<DeSciProject[]>([
    {
      id: '1',
      name: 'Project Nexus',
      description: 'AI model training for climate prediction',
      type: 'compute',
      reward: '$0.05/hour',
      participants: 1247,
      progress: 67,
    },
    {
      id: '2',
      name: 'Genome Atlas',
      description: 'Decentralized genomic data analysis',
      type: 'data',
      reward: '$0.10/GB',
      participants: 892,
      progress: 43,
    },
    {
      id: '3',
      name: 'Quantum Sim',
      description: 'Quantum computing simulation network',
      type: 'compute',
      reward: '$0.08/hour',
      participants: 2156,
      progress: 89,
    },
  ])

  const [myContributions] = useState([
    { project: 'Project Nexus', hours: 24, earned: '$1.20' },
    { project: 'Genome Atlas', data: '15 GB', earned: '$1.50' },
  ])

  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">DeSci Contributions</h1>
        <p className="text-sm sm:text-base text-text-secondary">Contribute to decentralized science and earn rewards</p>
      </div>

      {/* My Contributions Summary */}
      <div className="glass-card rounded-lg p-4 sm:p-6 shadow-card">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">My Contributions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface/50 rounded-lg p-4">
            <div className="text-xs sm:text-sm text-text-secondary mb-1">Total Earned</div>
            <div className="text-xl sm:text-2xl font-bold text-accent">$45.20</div>
          </div>
          <div className="bg-surface/50 rounded-lg p-4">
            <div className="text-xs sm:text-sm text-text-secondary mb-1">Compute Hours</div>
            <div className="text-xl sm:text-2xl font-bold">124h</div>
          </div>
          <div className="bg-surface/50 rounded-lg p-4">
            <div className="text-xs sm:text-sm text-text-secondary mb-1">Data Shared</div>
            <div className="text-xl sm:text-2xl font-bold">87 GB</div>
          </div>
        </div>
      </div>

      {/* Available Projects */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Available Projects</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project) => (
            <div key={project.id} className="glass-card rounded-lg p-4 sm:p-6 shadow-card hover:shadow-glow transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 sm:p-3 bg-accent/10 rounded-lg">
                    {project.type === 'compute' ? (
                      <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                    ) : (
                      <Database className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg">{project.name}</h3>
                    <p className="text-xs sm:text-sm text-text-secondary">{project.description}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-secondary">Reward Rate</span>
                  <span className="font-semibold text-accent">{project.reward}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-secondary">Participants</span>
                  <span className="font-semibold">{project.participants.toLocaleString()}</span>
                </div>
                <div>
                  <div className="flex justify-between items-center text-sm mb-2">
                    <span className="text-text-secondary">Progress</span>
                    <span className="font-semibold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-accent to-primary h-2 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedProject(project.id)}
                className="w-full btn-primary"
              >
                Contribute Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card rounded-lg p-6 sm:p-8 max-w-md w-full shadow-glow">
            <h2 className="text-xl sm:text-2xl font-bold mb-6">Start Contributing</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Contribution Type</label>
                <select className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors">
                  <option>Share Compute Resources</option>
                  <option>Upload Data</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">Duration (hours)</label>
                <input
                  type="number"
                  placeholder="24"
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <div className="flex items-center gap-2 text-sm text-accent mb-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-semibold">Estimated Earnings</span>
                </div>
                <div className="text-2xl font-bold">$1.20</div>
                <div className="text-xs text-text-secondary mt-1">Based on 24 hours @ $0.05/hour</div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setSelectedProject(null)
                  // Add contribution logic here
                }}
                className="flex-1 btn-primary"
              >
                Start Contributing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}