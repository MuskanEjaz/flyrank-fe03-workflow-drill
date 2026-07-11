import { useState } from 'react'
import './App.css'

const initialValues = {
  name: '',
  title: '',
  email: '',
  website: '',
  bio: '',
  theme: 'aurora',
}

function App() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Please add your display name.'
        if (value.trim().length < 2) return 'Name should be at least 2 characters.'
        return ''
      case 'title':
        if (!value.trim()) return 'Please add a title for your portfolio.'
        if (value.trim().length < 3) return 'Title should be at least 3 characters.'
        return ''
      case 'email':
        if (!value.trim()) return 'Email is required.'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.'
        return ''
      case 'website':
        if (!value.trim()) return ''
        if (!/^https?:\/\//i.test(value)) return 'Use a full URL, such as https://example.com'
        return ''
      case 'bio':
        if (!value.trim()) return 'Share a short bio so visitors know who you are.'
        if (value.trim().length < 20) return 'Bio should be at least 20 characters.'
        if (value.trim().length > 180) return 'Bio should stay under 180 characters.'
        return ''
      default:
        return ''
    }
  }

  const validateForm = (formValues) => {
    const nextErrors = {}

    Object.entries(formValues).forEach(([key, value]) => {
      if (key !== 'theme') {
        const error = validateField(key, value)
        if (error) nextErrors[key] = error
      }
    })

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (touched[name]) {
      setErrors((current) => ({
        ...current,
        [name]: validateField(name, value),
      }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(values)
    setErrors(nextErrors)
    setTouched({ name: true, title: true, email: true, website: true, bio: true })

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    } else {
      setSubmitted(false)
    }
  }

  const themeLabel = {
    aurora: 'Aurora Glow',
    midnight: 'Midnight',
    crisp: 'Crisp Studio',
  }[values.theme]

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Portfolio settings</p>
          <h1>Shape the first impression visitors get.</h1>
          <p className="hero-text">
            Fine-tune your identity, contact details, and storytelling so your portfolio feels polished and clear.
          </p>
        </div>
        <div className="preview-card" aria-label="Portfolio preview">
          <div className="preview-badge">Live preview</div>
          <h2>{values.name.trim() || 'Your Name'}</h2>
          <p>{values.title.trim() || 'Creative professional'}</p>
          <div className="preview-meta">
            <span>{values.email.trim() || 'email@example.com'}</span>
            <span>{themeLabel}</span>
          </div>
          <p className="preview-bio">{values.bio.trim() || 'Add a crisp bio to tell your story.'}</p>
        </div>
      </section>

      <form className="settings-form" onSubmit={handleSubmit} noValidate>
        <div className="form-card">
          <div className="form-header">
            <p className="eyebrow">Profile details</p>
            <h2>Personalize your portfolio</h2>
          </div>

          <div className="field-grid">
            <label className="field">
              <span>Display name</span>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Ava Chen"
              />
              {touched.name && errors.name ? <small>{errors.name}</small> : null}
            </label>

            <label className="field">
              <span>Professional title</span>
              <input
                type="text"
                name="title"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Product Designer"
              />
              {touched.title && errors.title ? <small>{errors.title}</small> : null}
            </label>

            <label className="field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="ava@example.com"
              />
              {touched.email && errors.email ? <small>{errors.email}</small> : null}
            </label>

            <label className="field">
              <span>Website</span>
              <input
                type="url"
                name="website"
                value={values.website}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="https://yoursite.com"
              />
              {touched.website && errors.website ? <small>{errors.website}</small> : null}
            </label>
          </div>

          <label className="field full-width">
            <span>Theme</span>
            <select name="theme" value={values.theme} onChange={handleChange}>
              <option value="aurora">Aurora Glow</option>
              <option value="midnight">Midnight</option>
              <option value="crisp">Crisp Studio</option>
            </select>
          </label>

          <label className="field full-width">
            <span>Short bio</span>
            <textarea
              name="bio"
              value={values.bio}
              onChange={handleChange}
              onBlur={handleBlur}
              rows="4"
              placeholder="I build thoughtful digital experiences for ambitious brands."
            />
            {touched.bio && errors.bio ? <small>{errors.bio}</small> : null}
          </label>

          <div className="actions">
            <button type="submit">Save settings</button>
            {submitted ? <p className="success">Looks great — your portfolio settings are ready to publish.</p> : null}
          </div>
        </div>
      </form>
    </main>
  )
}

export default App
