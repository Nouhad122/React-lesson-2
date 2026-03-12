import axios, { AxiosError } from 'axios'
import { useMutation, useQueryClient, type UseMutationResult } from '@tanstack/react-query'
import type { Student } from '../types/StudentTypes'

const updateStudent = async (student: Student): Promise<Student> => {
  const { id, ...body } = student
  if (!id) throw new Error('Student id is required for update')
  const response = await axios.put<Student>(
    `https://69af95a2c63dd197feb98c79.mockapi.io/api/v1/students/${id}`,
    body
  )
  return response.data
}

const useUpdateStudent = (): UseMutationResult<
  Student,
  AxiosError,
  Student,
  { previousStudents: Student[] | undefined }
> => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateStudent,

    onMutate: async (updatedStudent) => {
      await queryClient.cancelQueries({ queryKey: ['students'] })
      const previousStudents = queryClient.getQueryData<Student[]>(['students'])
      queryClient.setQueryData<Student[]>(['students'], (old) =>
        old
          ? old.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
          : [updatedStudent]
      )
      return { previousStudents }
    },

    onError: (_err, _variables, context) => {
      if (context?.previousStudents != null) {
        queryClient.setQueryData(['students'], context.previousStudents)
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['students'], exact: false })
    }
  })
}

export default useUpdateStudent
