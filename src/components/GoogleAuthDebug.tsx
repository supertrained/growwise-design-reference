
import React, { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { User } from '@supabase/supabase-js';

const GoogleAuthDebug = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [supabaseUser, setSupabaseUser] = useState<User | null>(null);
  const [sessionInfo, setSessionInfo] = useState<any>(null);
  const [profileData, setProfileData] = useState<any>(null);
  const [debugLogs, setDebugLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setDebugLogs(prev => [...prev, `[${timestamp}] ${message}`]);
    console.log(`[GoogleAuthDebug] ${message}`);
  };

  useEffect(() => {
    const checkAuthState = async () => {
      try {
        addLog('Verificando estado da autenticação...');
        
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) {
          addLog(`Erro ao obter sessão: ${sessionError.message}`);
          return;
        }
        
        setSessionInfo(session);
        setSupabaseUser(session?.user || null);
        
        if (session?.user) {
          addLog(`Usuário encontrado: ${session.user.email}`);
          addLog(`ID do usuário: ${session.user.id}`);
          addLog(`Provider: ${session.user.app_metadata?.provider || 'unknown'}`);
          addLog(`User metadata: ${JSON.stringify(session.user.user_metadata, null, 2)}`);
          
          // Verificar se o perfil existe
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();
            
          if (profileError) {
            addLog(`Erro ao buscar perfil: ${profileError.message}`);
          } else {
            addLog(`Perfil encontrado: ${JSON.stringify(profile, null, 2)}`);
            setProfileData(profile);
          }
        } else {
          addLog('Nenhum usuário autenticado');
        }
      } catch (error) {
        addLog(`Erro geral: ${(error as any)?.message || 'Erro desconhecido'}`);
      }
    };

    checkAuthState();
  }, []);

  const testGoogleLogin = async () => {
    try {
      addLog('Iniciando login com Google...');
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth`,
        },
      });
      
      if (error) {
        addLog(`Erro no login Google: ${error.message}`);
      } else {
        addLog('Login Google iniciado com sucesso');
      }
    } catch (error) {
      addLog(`Erro ao tentar login Google: ${(error as any)?.message}`);
    }
  };

  const testProfileCreation = async () => {
    if (!supabaseUser) {
      addLog('No Supabase user found');
      return;
    }

    try {
      addLog('Testing manual profile creation...');
      
      // Check current user context
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      addLog(`Current auth user ID: ${currentUser?.id}`);
      
      const newProfile = {
        id: supabaseUser.id,
        email: supabaseUser.email || '',
        first_name: supabaseUser.user_metadata?.first_name || supabaseUser.user_metadata?.given_name || supabaseUser.user_metadata?.name?.split(' ')[0] || '',
        last_name: supabaseUser.user_metadata?.last_name || supabaseUser.user_metadata?.family_name || supabaseUser.user_metadata?.name?.split(' ').slice(1).join(' ') || '',
        timezone: 'UTC',
        avatar_url: supabaseUser.user_metadata?.avatar_url || supabaseUser.user_metadata?.picture || null,
        measurement_preferences: {
          weight: 'metric',
          volume: 'metric',
          temperature: 'celsius',
          distance: 'metric'
        },
        accessibility_mode: false,
        answer_mode: 'concise',
        text_size: 'normal',
        created_at: new Date().toISOString(),
        onboarding_completed: false
      };

      addLog(`Attempting to create profile with data: ${JSON.stringify(newProfile, null, 2)}`);

      const { data, error } = await supabase
        .from('profiles')
        .insert(newProfile)
        .select()
        .single();

      if (error) {
        addLog(`Profile creation failed: ${JSON.stringify(error, null, 2)}`);
        
        // Try to get more details about the error
        if (error.code === 'PGRST116') {
          addLog('RLS Policy Error: User may not have permission to insert into profiles table');
        }
      } else {
        addLog(`Profile created successfully: ${JSON.stringify(data, null, 2)}`);
        setProfileData(data);
      }
    } catch (err) {
      addLog(`Unexpected error: ${JSON.stringify(err, null, 2)}`);
    }
  };

  const clearLogs = () => {
    setDebugLogs([]);
  };

  return (
    <div className="p-4 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Google Auth Debug</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button onClick={testGoogleLogin} variant="outline">
              Testar Login Google
            </Button>
            <Button onClick={testProfileCreation} variant="outline">
              Testar Criação de Perfil
            </Button>
            <Button onClick={clearLogs} variant="outline">
              Limpar Logs
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Estado do Auth Context:</h3>
              <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto">
                {JSON.stringify({
                  isAuthenticated,
                  isLoading,
                  hasUser: !!user,
                  userId: user?.id,
                  userEmail: user?.email,
                  firstName: user?.first_name,
                  lastName: user?.last_name
                }, null, 2)}
              </pre>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Usuário Supabase:</h3>
              <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto">
                {JSON.stringify({
                  hasSupabaseUser: !!supabaseUser,
                  id: supabaseUser?.id,
                  email: supabaseUser?.email,
                  provider: supabaseUser?.app_metadata?.provider,
                  userMetadata: supabaseUser?.user_metadata
                }, null, 2)}
              </pre>
            </div>
          </div>
          
          {profileData && (
            <div>
              <h3 className="font-semibold mb-2">Dados do Perfil:</h3>
              <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto">
                {JSON.stringify(profileData, null, 2)}
              </pre>
            </div>
          )}
          
          <div>
            <h3 className="font-semibold mb-2">Logs de Debug:</h3>
            <div className="bg-black text-green-400 p-2 rounded text-xs h-64 overflow-auto font-mono">
              {debugLogs.map((log, index) => (
                <div key={index}>{log}</div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GoogleAuthDebug;
