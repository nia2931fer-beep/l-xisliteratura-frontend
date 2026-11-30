import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import { TermosDeUsoModal } from './TermoDeUsoModal'
import styles from '../styles/components/RegisterForm.module.css'
const esquema = z 
        .object({
            nome: z.string().min(1, 'Informe seu nome.'),
            email: z.string().min(1, 'Informe seu e-mail.').email('E-mail inválido.'),
            senha: z.string().min(6, 'A senha precisa ter pelo menos 6 caracteres.'),
            confirmarSenha: z.string().min(1, 'Confirme sua senha.'),
            aceiteTermos: z
            .boolean()
            .refine((valor) => valor === true, { message: 'É preciso aceitar os termos de uso.'}),
        })
            .refine((dados) => dados.senha == dados.confirmarSenha,{
                message: 'As senhas não coferem.',
                path: ['confirmarSenha'],
            })
function RegisterForm() {
    const { cadastrar } = useAuth()
    const navigate = useNavigate()
    const [erroCadastro, setErroCadastro] = useState(null)
    const [termosAberto, setTermosAberto] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(esquema), defaultValues: {aceiteTermos:false}})
    
    async function aoSubmeter(dados) {
        setErroCadastro(null)
        try {
            await cadastrar({ nome: dados.nome, email: dados.email, senha: dados.senha})
            navigate('/dashbord')
        } catch (erro) {
            setErroCadastro(erro.message)
        }
    }
    
    return (
        <Card className={styles.card}>
            <h1 className={styles.title}>Criar conta</h1>

            <form 
               onSubmit={handleSubmit(aoSubmeter)}
               className={styles.formulario}
               noValidate
            >
                <Input
                label="Nome"
                id="nome"
                placeholder="Seu nome"
                autoComplete="name"
                {...register('nome')}
                />
                {errors.nome && 
                ( <p role="alert">
                    {errors.nome.message}
                    </p> 
                )}

                <Input
                label="E-mail"
                id="email"
                type="email"
                placeholder="voce@exemplo.com"
                autoComplete="email"
                {...register('email')}
                />
                {errors.email && 
                ( <p role="alert">
                    {errors.email.message}
                    </p> 
                )}

                <Input
                label="Senha"
                id="senha"
                type="password"
                placeholder="........"
                autoComplete="new-password"
                {...register('senha')}
                />
                {errors.senha && 
                ( <p role="alert">
                    {errors.senha.message}
                    </p> 
                )}

                <Input
                label="Confirmar Senha"
                id="confirmarSenha"
                type="password"
                placeholder="........"
                autoComplete="new-password"
                {...register('confirmarSenha')}
                />
                {errors.confirmarSenha && 
                ( <p role="alert">
                    {errors.confirmarSenha.message}
                    </p> 
                )}

                <div className={styles.termosCampo}>
                    <label className={styles.termos}>
                        <input
                          type="checkbox"
                          className={styles.checkbox}
                          {...register('aceiteTermos')}
                        />

                        <span>
                            Ao continua, você aceita os{''}

                            <button
                              type="button"
                              className={styles.linkTermos}
                              onClick={() => setTermosAberto(true)}
                            >
                                termos de uso
                            </button>

                            {' '} do Léxis Literatura
                        </span>
                    </label>
                </div>
                {erroCadastro &&(
                    <p role="alert" className={styles.erroGeral}>
                        {erroCadastro}
                    </p>
                )}

                <Button type="submit" variant="primary" disabled={isSubmitting}>
                    Criar Conta
                </Button>
            </form>

            <p className={styles.footer}>
                Já tem conta? <Link to="/login">entrar</Link>
            </p>

            <TermosDeUsoModal
              open={termosAberto}
              onClose={() => setTermosAberto(false)}
            />
        </Card>
    )
}
export { RegisterForm}