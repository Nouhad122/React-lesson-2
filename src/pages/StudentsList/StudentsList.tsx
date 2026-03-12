import { Link } from 'react-router-dom'
import type { Student } from '../../types/StudentTypes'
import './StudentsList.scss'
import useGetStudents from '../../hooks/useGetStudents'
import useDeleteStudent from '../../hooks/useDeleteStudent'
import { useContext } from 'react'
import StudentFormModalContext from '../../contexts/StudentFormModalContext'

const StudentsList = () => {
    const { data: studentsData, isLoading, isError, error } = useGetStudents();
    const removeStudent = useDeleteStudent();
    const { openEditModal } = useContext(StudentFormModalContext);

    if(isLoading){
        <div className='student-list-page'>
            loading students...
        </div>
    }

    if(isError){
        <div className='student-list-page'>
            error: {error.message}
        </div>
    }

    if(studentsData?.length === 0){
        return (
            <div className='student-list-page'>
                No students found
            </div>
        )
    }

  return (
    <div className="page students-list-page">
        <h1 className="page-title">Students</h1>
        <ul className="student-list">
            {studentsData?.map((s:Student) =>(
                <li key={s.id} className="student-list-item">
                    <Link to={`/student/${s.id}`} className="student-link">
                        <span className="student-name">{s.name}</span>
                        <span className="student-course">{s.course}</span>
                    </Link>
                    <div className="student-list-actions">
                      <button
                        type="button"
                        className="student-list-edit-btn"
                        onClick={(e) => { e.preventDefault(); openEditModal(s); }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="student-list-delete-btn"
                        onClick={() => s.id != null && removeStudent.mutate(s.id)}
                        disabled={removeStudent.isPending}
                      >
                        {removeStudent.isPending ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default StudentsList
