'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/components/providers/AuthProvider'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useForm } from 'react-hook-form'
import { 
  Users, 
  Settings, 
  UserPlus, 
  Trash2, 
  Save, 
  ArrowLeft, 
  Crown, 
  Shield, 
  User,
  Mail,
  Calendar,
  AlertTriangle,
  MoreVertical
} from 'lucide-react'
import { api } from '@/lib/api'
import toast from 'react-hot-toast'
import Link from 'next/link'

interface Team {
  id: number
  name: string
  slug: string
  description?: string
  owner_id: number
  is_active: boolean
  created_at: string
  updated_at?: string
}

interface TeamMember {
  id: number
  user_id: number
  team_id: number
  role: 'OWNER' | 'ADMIN' | 'MEMBER'
  is_active: boolean
  joined_at: string
  user?: {
    id: number
    username: string
    email: string
    full_name?: string
  }
}

interface TeamForm {
  name: string
  description: string
}

interface AddMemberForm {
  email: string
  role: 'ADMIN' | 'MEMBER'
}

export default function TeamSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const teamId = params.id as string
  
  const [team, setTeam] = useState<Team | null>(null)
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [membersLoading, setMembersLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'general' | 'members' | 'danger'>('general')
  const [showAddMember, setShowAddMember] = useState(false)
  const [updating, setUpdating] = useState(false)

  const { register: registerTeam, handleSubmit: handleTeamSubmit, setValue: setTeamValue, formState: { errors: teamErrors } } = useForm<TeamForm>()
  const { register: registerMember, handleSubmit: handleMemberSubmit, reset: resetMember, formState: { errors: memberErrors } } = useForm<AddMemberForm>()

  useEffect(() => {
    if (user && teamId) {
      fetchTeam()
      fetchMembers()
    }
  }, [user, teamId])

  const fetchTeam = async () => {
    try {
      const response = await api.get(`/teams/${teamId}`)
      setTeam(response.data)
      setTeamValue('name', response.data.name)
      setTeamValue('description', response.data.description || '')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to fetch team')
      router.push('/teams')
    } finally {
      setLoading(false)
    }
  }

  const fetchMembers = async () => {
    try {
      const response = await api.get(`/teams/${teamId}/members`)
      setMembers(response.data)
    } catch (error: any) {
      toast.error('Failed to fetch team members')
    } finally {
      setMembersLoading(false)
    }
  }

  const onTeamUpdate = async (data: TeamForm) => {
    setUpdating(true)
    try {
      const response = await api.put(`/teams/${teamId}`, data)
      setTeam(response.data)
      toast.success('Team updated successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to update team')
    } finally {
      setUpdating(false)
    }
  }

  const onAddMember = async (data: AddMemberForm) => {
    try {
      // First, we need to find the user by email
      const userResponse = await api.get(`/auth/search?email=${data.email}`)
      if (!userResponse.data) {
        toast.error('User not found')
        return
      }

      await api.post(`/teams/${teamId}/members`, {
        user_id: userResponse.data.id,
        role: data.role
      })
      
      await fetchMembers()
      resetMember()
      setShowAddMember(false)
      toast.success('Member added successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to add member')
    }
  }

  const removeMember = async (memberId: number) => {
    if (!confirm('Are you sure you want to remove this member?')) return

    try {
      await api.delete(`/teams/${teamId}/members/${memberId}`)
      await fetchMembers()
      toast.success('Member removed successfully!')
    } catch (error: any) {
      toast.error('Failed to remove member')
    }
  }

  const updateMemberRole = async (memberId: number, newRole: 'ADMIN' | 'MEMBER') => {
    try {
      await api.put(`/teams/${teamId}/members/${memberId}`, { role: newRole })
      await fetchMembers()
      toast.success('Member role updated!')
    } catch (error: any) {
      toast.error('Failed to update member role')
    }
  }

  const deleteTeam = async () => {
    if (!confirm('Are you sure you want to delete this team? This action cannot be undone.')) return

    try {
      await api.delete(`/teams/${teamId}`)
      toast.success('Team deleted successfully!')
      router.push('/teams')
    } catch (error: any) {
      toast.error('Failed to delete team')
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'OWNER': return <Crown className="h-4 w-4 text-yellow-500" />
      case 'ADMIN': return <Shield className="h-4 w-4 text-blue-500" />
      default: return <User className="h-4 w-4 text-gray-500" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'OWNER': return 'bg-yellow-100 text-yellow-800'
      case 'ADMIN': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const isOwner = team?.owner_id === user?.id
  const isAdmin = members.find(m => m.user_id === user?.id && m.role === 'ADMIN') || isOwner

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in</h1>
          <p className="text-gray-600">You need to be signed in to view team settings.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!team) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Team not found</h1>
          <p className="text-gray-600 mb-4">The team you're looking for doesn't exist or you don't have access to it.</p>
          <Link href="/teams">
            <Button>Back to Teams</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/teams" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <div className="ml-3">
                <h1 className="text-2xl font-bold text-gray-900">{team.name}</h1>
                <p className="text-sm text-gray-500">#{team.slug}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                {members.length} member{members.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 mb-8">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('general')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'general'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Settings className="inline-block w-4 h-4 mr-2" />
                General
              </button>
              <button
                onClick={() => setActiveTab('members')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'members'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Users className="inline-block w-4 h-4 mr-2" />
                Members
              </button>
              {isOwner && (
                <button
                  onClick={() => setActiveTab('danger')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'danger'
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-red-700 hover:border-red-300'
                  }`}
                >
                  <AlertTriangle className="inline-block w-4 h-4 mr-2" />
                  Danger Zone
                </button>
              )}
            </nav>
          </div>

          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Team Information</CardTitle>
                  <CardDescription>
                    Update your team's basic information and settings.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleTeamSubmit(onTeamUpdate)} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Team Name
                      </label>
                      <Input
                        id="name"
                        {...registerTeam('name', { required: 'Team name is required' })}
                        placeholder="Enter team name"
                      />
                      {teamErrors.name && (
                        <p className="mt-1 text-sm text-red-600">{teamErrors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <Input
                        id="description"
                        {...registerTeam('description')}
                        placeholder="Enter team description"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Team Slug
                        </label>
                        <Input
                          value={team.slug}
                          disabled
                          className="bg-gray-50"
                        />
                        <p className="mt-1 text-sm text-gray-500">Team slug cannot be changed</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Created
                        </label>
                        <Input
                          value={new Date(team.created_at).toLocaleDateString()}
                          disabled
                          className="bg-gray-50"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" disabled={updating || !isAdmin}>
                        {updating ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Updating...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Members Tab */}
          {activeTab === 'members' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Team Members</CardTitle>
                      <CardDescription>
                        Manage team members and their roles.
                      </CardDescription>
                    </div>
                    {isAdmin && (
                      <Button onClick={() => setShowAddMember(true)}>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Add Member
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {showAddMember && (
                    <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                      <h3 className="text-lg font-medium mb-4">Add New Member</h3>
                      <form onSubmit={handleMemberSubmit(onAddMember)} className="space-y-4">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                          </label>
                          <Input
                            id="email"
                            type="email"
                            {...registerMember('email', { required: 'Email is required' })}
                            placeholder="Enter member's email"
                          />
                          {memberErrors.email && (
                            <p className="mt-1 text-sm text-red-600">{memberErrors.email.message}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                            Role
                          </label>
                          <select
                            {...registerMember('role')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                          >
                            <option value="MEMBER">Member</option>
                            <option value="ADMIN">Admin</option>
                          </select>
                        </div>
                        <div className="flex space-x-2">
                          <Button type="submit">Add Member</Button>
                          <Button type="button" variant="outline" onClick={() => setShowAddMember(false)}>
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </div>
                  )}

                  {membersLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {members.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                              <User className="h-5 w-5 text-primary-600" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">
                                  {member.user?.full_name || member.user?.username || 'Unknown User'}
                                </span>
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                                  {getRoleIcon(member.role)}
                                  <span className="ml-1">{member.role}</span>
                                </span>
                              </div>
                              <div className="flex items-center text-sm text-gray-500">
                                <Mail className="h-3 w-3 mr-1" />
                                {member.user?.email}
                                <Calendar className="h-3 w-3 ml-3 mr-1" />
                                Joined {new Date(member.joined_at).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          {isAdmin && member.user_id !== user?.id && (
                            <div className="flex items-center space-x-2">
                              {member.role !== 'OWNER' && (
                                <>
                                  <select
                                    value={member.role}
                                    onChange={(e) => updateMemberRole(member.id, e.target.value as 'ADMIN' | 'MEMBER')}
                                    className="text-sm border border-gray-300 rounded px-2 py-1"
                                  >
                                    <option value="MEMBER">Member</option>
                                    <option value="ADMIN">Admin</option>
                                  </select>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => removeMember(member.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Danger Zone Tab */}
          {activeTab === 'danger' && isOwner && (
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center text-red-600">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Danger Zone
                </CardTitle>
                <CardDescription>
                  Irreversible and destructive actions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Delete Team</h3>
                    <p className="text-sm text-gray-500">
                      Permanently delete this team and all associated data.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={deleteTeam}
                    className="text-red-600 border-red-300 hover:bg-red-50"
                  >
                    Delete Team
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
