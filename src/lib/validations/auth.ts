import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  senha: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

export const cadastroSchema = z
  .object({
    nomeCompleto: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
    username: z
      .string()
      .min(3, 'Username deve ter no mínimo 3 caracteres')
      .max(20, 'Username deve ter no máximo 20 caracteres')
      .regex(/^[a-zA-Z0-9_]+$/, 'Username só pode conter letras, números e _'),
    email: z.string().email('E-mail inválido'),
    senha: z
      .string()
      .min(8, 'Senha deve ter no mínimo 8 caracteres')
      .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
      .regex(/[0-9]/, 'Senha deve conter pelo menos um número'),
    confirmarSenha: z.string(),
    dataNascimento: z.string().optional(),
    sexo: z.enum(['masculino', 'feminino', 'outro', 'prefiro_nao_dizer']).optional(),
    pais: z.string().optional(),
    telefone: z.string().optional(),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    message: 'Senhas não coincidem',
    path: ['confirmarSenha'],
  })

export const recuperarSenhaSchema = z.object({
  email: z.string().email('E-mail inválido'),
})

export const novaSenhaSchema = z
  .object({
    senha: z
      .string()
      .min(8, 'Senha deve ter no mínimo 8 caracteres')
      .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
      .regex(/[0-9]/, 'Senha deve conter pelo menos um número'),
    confirmarSenha: z.string(),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    message: 'Senhas não coincidem',
    path: ['confirmarSenha'],
  })

export type LoginInput = z.infer<typeof loginSchema>
export type CadastroInput = z.infer<typeof cadastroSchema>
export type RecuperarSenhaInput = z.infer<typeof recuperarSenhaSchema>
export type NovaSenhaInput = z.infer<typeof novaSenhaSchema>
