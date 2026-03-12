import axios, { AxiosError } from 'axios'
import { useMutation, useQueryClient, type UseMutationResult } from '@tanstack/react-query'
import type { AddStudentResponse, Student } from '../types/StudentTypes'

const requestData = async(data: Student) : Promise<AddStudentResponse> => {
    const response = await axios.post<AddStudentResponse>(
    'https://69af95a2c63dd197feb98c79.mockapi.io/api/v1/students'
    , data
    );

    return response.data;
}

const useAddStudent = () : UseMutationResult<
 AddStudentResponse,
 AxiosError,
 Student,
 { previousStudents: Student[] | undefined }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: requestData,

    onMutate: async (newStudent) => {
      await queryClient.cancelQueries({ queryKey: ['students'] });
      const previousStudents = queryClient.getQueryData<Student[]>(['students']);
      queryClient.setQueryData<Student[]>(['students'], (old) =>
        old ? [...old, newStudent] : [newStudent]
      );
      return { previousStudents };
    },

    onError: (_err, _newStudent, context) => {
      if (context?.previousStudents != null) {
        queryClient.setQueryData(['students'], context.previousStudents);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['students'], exact: false });
    }
  })
}

export default useAddStudent
