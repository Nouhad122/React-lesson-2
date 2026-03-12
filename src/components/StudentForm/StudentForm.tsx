import { createPortal } from 'react-dom'
import './StudentForm.scss'
import { useContext, useRef, useEffect } from 'react'
import StudentFormModalContext from '../../contexts/StudentFormModalContext'
import useAddStudent from '../../hooks/useAddStudent'
import useUpdateStudent from '../../hooks/useUpdateStudent'

const StudentForm = () => {
  const { mode, studentToEdit, closeModal } = useContext(StudentFormModalContext)
  const addStudent = useAddStudent()
  const updateStudent = useUpdateStudent()

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const courseRef = useRef<HTMLInputElement>(null)

  const isEdit = mode === 'edit'

  useEffect(() => {
    if (mode !== 'edit' || !studentToEdit) return
    if (nameRef.current) nameRef.current.value = studentToEdit.name
    if (emailRef.current) emailRef.current.value = studentToEdit.email
    if (courseRef.current) courseRef.current.value = studentToEdit.course
  }, [mode, studentToEdit])

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = nameRef.current?.value ?? ''
    const email = emailRef.current?.value ?? ''
    const course = courseRef.current?.value ?? ''

    if (!name || !email || !course) {
      return alert('Please fill all the fields')
    }

    if (isEdit && studentToEdit?.id) {
      updateStudent.mutate(
        { ...studentToEdit, name, email, course },
        { onSuccess: () => closeModal() }
      )
    } else {
      addStudent.mutate({ name, email, course })
      closeModal()
    }
  }

  if (mode == null) return null

  const title = isEdit ? 'Edit Student' : 'Add Student';
  const submitLabel = isEdit
    ? (updateStudent.isPending ? 'Saving…' : 'Save changes')
    : 'Add Student'
  const isPending = isEdit ? updateStudent.isPending : addStudent.isPending

  return createPortal(
    <div className="student-form-modal-overlay" onClick={closeModal}>
      <div className="student-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="student-form-modal-header">
          <h2 className="student-form-modal-title">{title}</h2>
          <button
            type="button"
            onClick={closeModal}
            className="student-form-modal-close"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form className="student-form-form" onSubmit={handleSubmit}>
          <input
            ref={nameRef}
            type="text"
            placeholder="Name"
            className="student-form-input"
          />
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className="student-form-input"
          />
          <input
            ref={courseRef}
            type="text"
            placeholder="Course"
            className="student-form-input"
          />
          <button
            type="submit"
            className="student-form-submit"
            disabled={isPending}
          >
            {submitLabel}
          </button>
        </form>
      </div>
    </div>,
    document.getElementById('root-modal') as HTMLElement
  )
}

export default StudentForm
