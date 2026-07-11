import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const initialValues = {
  name: '',
  title: '',
  email: '',
  website: '',
  theme: 'aurora',
  bio: '',
}

const fieldOrder = ['name', 'title', 'email', 'website', 'theme', 'bio']

function App() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const fieldRefs = useRef({})

  const validateField = (name, value) => {
    const trimmedValue = value.trim()

    switch (name) {
      case 'name':
        if (!trimmedValue) return 'Display name is required.'
        if (trimmedValue.length < 2 || trimmedValue.length > 50) return 'Display name must be 2-50 characters.'
        return ''
      case 'title':
        if (!trimmedValue) return 'Professional title is required.'
        if (trimmedValue.length < 3 || trimmedValue.length > 60) return 'Professional title must be 3-60 characters.'
        return ''
      case 'email':
        if (!trimmedValue) return 'Email address is required.'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) return 'Enter a valid email address.'
        return ''
      case 'website':
        if (!trimmedValue) return ''
        if (!/^https?:\/\//i.test(trimmedValue)) return 'Use a complete http:// or https:// URL.'
        return ''
      case 'theme':
        return ''
      case 'bio':
        if (!trimmedValue) return 'Short bio is required.'
        if (trimmedValue.length < 20 || trimmedValue.length > 300) return 'Short bio must be 20-300 characters.'
        return ''
      default:
        return ''
    }
  }

  const validateForm = (formValues) => {
    const nextErrors = {}
    fieldOrder.forEach((fieldName) => {
      const fieldError = validateField(fieldName, formValues[fieldName])
      if (fieldError) {
        nextErrors[fieldName] = fieldError
      }
    })

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (submitted) {
      setSubmitted(false)
    }

    if (touched[name] || errors[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]: validateField(name, value),
      }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }))
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: validateField(name, value),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(values)
    setErrors(nextErrors)
    setTouched({ name: true, title: true, email: true, website: true, theme: true, bio: true })

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      const firstInvalidField = fieldOrder.find((fieldName) => nextErrors[fieldName])
      if (firstInvalidField) {
        fieldRefs.current[firstInvalidField]?.focus()
      }
      return
    }

    setSubmitted(true)
  }

  useEffect(() => {
    if (!submitted) {
      return
    }
  }, [submitted])

  const previewTheme = useMemo(() => {
    switch (values.theme) {
      case 'midnight':
        return 'Midnight Accent'
      case 'crisp':
        return 'Crisp Studio'
      default:
        return 'Aurora Glow'
    }
  }, [values.theme])

  const previewName = values.name.trim() || 'Your Name'
  const previewTitle = values.title.trim() || 'Creative professional'
  const previewEmail = values.email.trim() || 'you@example.com'
  const previewBio = values.bio.trim() || 'A short bio will appear here as you type.'

  return (
    <main className="app-shell">
      <section className="hero-card" aria-label="Portfolio settings overview">
        <div className="hero-copy">
          <p className="eyebrow">Portfolio settings</p>
          <h1>Shape the first impression visitors get.</h1>
          <p className="hero-text">
            Configure the details people notice first and keep your portfolio aligned with your personal brand.
          </p>
        </div>
        <aside className="preview-card" aria-label="Portfolio preview">
          <div className="preview-badge">Live preview</div>
          <h2>{previewName}</h2>
          <p>{previewTitle}</p>
          <div className="preview-meta">
            <span>{previewEmail}</span>
            <span>{previewTheme}</span>
          </div>
          <p className="preview-bio">{previewBio}</p>
        </aside>
      </section>

      <form className="settings-form" onSubmit={handleSubmit} noValidate>
        <div className="form-card">
          <div className="form-header">
            <p className="eyebrow">Profile details</p>
            <h2>Personalize your portfolio</h2>
          </div>

          <div className="field-grid">
            <label className="field" htmlFor="name">
              <span>Display name</span>
              <input
                id="name"
                ref={(element) => {
                  fieldRefs.current.name = element
                }}
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.name && errors.name)}
                aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
                placeholder="Ava Chen"
              />
              {touched.name && errors.name ? <small id="name-error">{errors.name}</small> : null}
            </label>

            <label className="field" htmlFor="title">
              <span>Professional title</span>
              <input
                id="title"
                ref={(element) => {
                  fieldRefs.current.title = element
                }}
                name="title"
                type="text"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.title && errors.title)}
                aria-describedby={touched.title && errors.title ? 'title-error' : undefined}
                placeholder="Product Designer"
              />
              {touched.title && errors.title ? <small id="title-error">{errors.title}</small> : null}
            </label>

            <label className="field" htmlFor="email">
              <span>Email address</span>
              <input
                id="email"
                ref={(element) => {
                  fieldRefs.current.email = element
                }}
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                placeholder="ava@example.com"
              />
              {touched.email && errors.email ? <small id="email-error">{errors.email}</small> : null}
            </label>

            <label className="field" htmlFor="website">
              <span>Website</span>
              <input
                id="website"
                ref={(element) => {
                  fieldRefs.current.website = element
                }}
                name="website"
                type="url"
                value={values.website}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.website && errors.website)}
                aria-describedby={touched.website && errors.website ? 'website-error' : undefined}
                placeholder="https://yourportfolio.com"
              />
              {touched.website && errors.website ? <small id="website-error">{errors.website}</small> : null}
            </label>
          </div>

          <label className="field full-width" htmlFor="theme">
            <span>Theme</span>
            <select
              id="theme"
              ref={(element) => {
                fieldRefs.current.theme = element
              }}
              name="theme"
              value={values.theme}
              onChange={handleChange}
              aria-invalid={Boolean(touched.theme && errors.theme)}
            >
              <option value="aurora">Aurora Glow</option>
              <option value="midnight">Midnight Accent</option>
              <option value="crisp">Crisp Studio</option>
            </select>
          </label>

          <label className="field full-width" htmlFor="bio">
            <span>Short bio</span>
            <textarea
              id="bio"
              ref={(element) => {
                fieldRefs.current.bio = element
              }}
              name="bio"
              value={values.bio}
              onChange={handleChange}
              onBlur={handleBlur}
              rows="4"
              aria-invalid={Boolean(touched.bio && errors.bio)}
              aria-describedby={touched.bio && errors.bio ? 'bio-error' : undefined}
              placeholder="I build thoughtful digital experiences for ambitious brands."
            />
            {touched.bio && errors.bio ? <small id="bio-error">{errors.bio}</small> : null}
          </label>

          <div className="actions">
            <button type="submit">Save settings</button>
            {submitted ? (
              <p className="success" role="status" aria-live="polite">
                Settings saved successfully.
              </p>
            ) : null}
          </div>
        </div>
      </form>
    </main>
  )
}

export default App
