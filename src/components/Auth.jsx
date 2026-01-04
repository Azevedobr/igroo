import { useState } from 'react'
import './Auth.css'

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [userType, setUserType] = useState('produtor')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    userType: 'produtor',
    cnpj: '',
    telefone: '',
    cep: '',
    endereco: '',
    cidade: '',
    estado: ''
  })
  const [errors, setErrors] = useState({})

  const validateCNPJ = (cnpj) => {
    const cleanCNPJ = cnpj.replace(/[^\d]/g, '')
    return cleanCNPJ.length === 14
  }

  const validatePhone = (phone) => {
    const cleanPhone = phone.replace(/[^\d]/g, '')
    return cleanPhone.length >= 10 && cleanPhone.length <= 11
  }

  const formatCNPJ = (value) => {
    const cleanValue = value.replace(/[^\d]/g, '')
    return cleanValue
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .substring(0, 18)
  }

  const formatPhone = (value) => {
    const cleanValue = value.replace(/[^\d]/g, '')
    if (cleanValue.length <= 10) {
      return cleanValue
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2')
    } else {
      return cleanValue
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .substring(0, 15)
    }
  }

  const formatCEP = (value) => {
    const cleanValue = value.replace(/[^\d]/g, '')
    return cleanValue
      .replace(/(\d{5})(\d)/, '$1-$2')
      .substring(0, 9)
  }

  const buscarCEP = async (cep) => {
    const cleanCEP = cep.replace(/[^\d]/g, '')
    if (cleanCEP.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`)
        const data = await response.json()
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            endereco: data.logradouro,
            cidade: data.localidade,
            estado: data.uf
          }))
        }
      } catch (error) {
        console.log('Erro ao buscar CEP:', error)
      }
    }
  }

  const handleInputChange = (field, value) => {
    let formattedValue = value
    
    if (field === 'cnpj') {
      formattedValue = formatCNPJ(value)
    } else if (field === 'telefone') {
      formattedValue = formatPhone(value)
    } else if (field === 'cep') {
      formattedValue = formatCEP(value)
      if (formattedValue.replace(/[^\d]/g, '').length === 8) {
        buscarCEP(formattedValue)
      }
    }
    
    setFormData({...formData, [field]: formattedValue})
    
    // Limpar erro quando o usuário começar a digitar
    if (errors[field]) {
      setErrors({...errors, [field]: ''})
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = 'Nome é obrigatório'
      }
      
      if (!formData.telefone.trim()) {
        newErrors.telefone = 'Telefone é obrigatório'
      } else if (!validatePhone(formData.telefone)) {
        newErrors.telefone = 'Telefone inválido'
      }
      
      if (userType === 'produtor' || userType === 'fornecedor') {
        if (userType === 'fornecedor') {
          if (!formData.cnpj.trim()) {
            newErrors.cnpj = 'CNPJ é obrigatório'
          } else if (!validateCNPJ(formData.cnpj)) {
            newErrors.cnpj = 'CNPJ inválido'
          }
        }
        
        if (!formData.cep.trim()) {
          newErrors.cep = 'CEP é obrigatório'
        }
        
        if (!formData.endereco.trim()) {
          newErrors.endereco = 'Endereço é obrigatório'
        }
        
        if (!formData.cidade.trim()) {
          newErrors.cidade = 'Cidade é obrigatória'
        }
        
        if (!formData.estado.trim()) {
          newErrors.estado = 'Estado é obrigatório'
        }
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onLogin({...formData, userType})
    }
  }

  const handleUserTypeChange = (type) => {
    console.log('Mudando tipo de usuário para:', type)
    setUserType(type)
    setFormData({...formData, userType: type})
    setErrors({})
  }

  const handleGoogleLogin = () => {
    onLogin({ ...formData, provider: 'google' })
  }

  return (
    <div className="auth-container">
      <div className="auth-splash">
        <div className="logo-section">
          <div className="logo-large">🌾</div>
          <h1>Kampo</h1>
          <p>Marketplace Inteligente de Insumos Agrícolas</p>
        </div>
      </div>
      
      <div className="auth-form-container">
        <div className="auth-form">
          <div className="form-header">
            <h2>{isLogin ? 'Entrar' : 'Criar Conta'}</h2>
            <p>{isLogin ? 'Acesse sua conta' : 'Junte-se ao Kampo'}</p>
          </div>

          {!isLogin && (
            <div className="user-type-selector">
              <label className={userType === 'produtor' ? 'active' : ''}>
                <input
                  type="radio"
                  value="produtor"
                  checked={userType === 'produtor'}
                  onChange={(e) => handleUserTypeChange(e.target.value)}
                />
                👨🌾 Produtor
              </label>
              <label className={userType === 'fornecedor' ? 'active' : ''}>
                <input
                  type="radio"
                  value="fornecedor"
                  checked={userType === 'fornecedor'}
                  onChange={(e) => handleUserTypeChange(e.target.value)}
                />
                🏭 Fornecedor
              </label>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Nome completo"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={errors.name ? 'error' : ''}
                    required
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>
                
                <div className="input-group">
                  <input
                    type="tel"
                    placeholder="Telefone"
                    value={formData.telefone}
                    onChange={(e) => handleInputChange('telefone', e.target.value)}
                    className={errors.telefone ? 'error' : ''}
                    required
                  />
                  {errors.telefone && <span className="error-message">{errors.telefone}</span>}
                </div>
                
                {(userType === 'produtor' || userType === 'fornecedor') && (
                  <>
                    {userType === 'fornecedor' && (
                      <div className="input-group">
                        <input
                          type="text"
                          placeholder="CNPJ"
                          value={formData.cnpj}
                          onChange={(e) => handleInputChange('cnpj', e.target.value)}
                          className={errors.cnpj ? 'error' : ''}
                          required
                        />
                        {errors.cnpj && <span className="error-message">{errors.cnpj}</span>}
                      </div>
                    )}
                    
                    <div className="input-group">
                      <input
                        type="text"
                        placeholder="CEP"
                        value={formData.cep}
                        onChange={(e) => handleInputChange('cep', e.target.value)}
                        className={errors.cep ? 'error' : ''}
                        required
                      />
                      {errors.cep && <span className="error-message">{errors.cep}</span>}
                    </div>
                    
                    <div className="input-group">
                      <input
                        type="text"
                        placeholder="Endereço completo"
                        value={formData.endereco}
                        onChange={(e) => handleInputChange('endereco', e.target.value)}
                        className={errors.endereco ? 'error' : ''}
                        required
                      />
                      {errors.endereco && <span className="error-message">{errors.endereco}</span>}
                    </div>
                    
                    <div className="input-row">
                      <div className="input-group">
                        <input
                          type="text"
                          placeholder="Cidade"
                          value={formData.cidade}
                          onChange={(e) => handleInputChange('cidade', e.target.value)}
                          className={errors.cidade ? 'error' : ''}
                          required
                        />
                        {errors.cidade && <span className="error-message">{errors.cidade}</span>}
                      </div>
                      
                      <div className="input-group">
                        <select
                          value={formData.estado}
                          onChange={(e) => handleInputChange('estado', e.target.value)}
                          className={errors.estado ? 'error' : ''}
                          required
                        >
                          <option value="">Estado</option>
                          <option value="AC">Acre</option>
                          <option value="AL">Alagoas</option>
                          <option value="AP">Amapá</option>
                          <option value="AM">Amazonas</option>
                          <option value="BA">Bahia</option>
                          <option value="CE">Ceará</option>
                          <option value="DF">Distrito Federal</option>
                          <option value="ES">Espírito Santo</option>
                          <option value="GO">Goiás</option>
                          <option value="MA">Maranhão</option>
                          <option value="MT">Mato Grosso</option>
                          <option value="MS">Mato Grosso do Sul</option>
                          <option value="MG">Minas Gerais</option>
                          <option value="PA">Pará</option>
                          <option value="PB">Paraíba</option>
                          <option value="PR">Paraná</option>
                          <option value="PE">Pernambuco</option>
                          <option value="PI">Piauí</option>
                          <option value="RJ">Rio de Janeiro</option>
                          <option value="RN">Rio Grande do Norte</option>
                          <option value="RS">Rio Grande do Sul</option>
                          <option value="RO">Rondônia</option>
                          <option value="RR">Roraima</option>
                          <option value="SC">Santa Catarina</option>
                          <option value="SP">São Paulo</option>
                          <option value="SE">Sergipe</option>
                          <option value="TO">Tocantins</option>
                        </select>
                        {errors.estado && <span className="error-message">{errors.estado}</span>}
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
            
            <input
              type="email"
              placeholder="E-mail"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            
            <input
              type="password"
              placeholder="Senha"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
            
            <button type="submit" className="btn-primary">
              {isLogin ? 'Entrar' : 'Criar Conta'}
            </button>
          </form>

          <div className="divider">
            <span>ou</span>
          </div>

          <button onClick={handleGoogleLogin} className="btn-google">
            <span className="google-icon">G</span>
            Continuar com Google
          </button>

          <div className="form-footer">
            <p>
              {isLogin ? 'Não tem conta?' : 'Já tem conta?'}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="link-btn"
              >
                {isLogin ? 'Cadastre-se' : 'Faça login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth