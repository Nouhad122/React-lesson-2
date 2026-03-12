import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'

const deleteStudent = async (id: string) =>{
    const deleteRequest = await axios.delete(`https://69af95a2c63dd197feb98c79.mockapi.io/api/v1/students/${id}`);
    return deleteRequest.data;
}

const useDeleteStudent = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteStudent,
        onSuccess: () =>{
            queryClient.invalidateQueries({ queryKey: ['students'], exact: false})
        }
    });
}

export default useDeleteStudent
