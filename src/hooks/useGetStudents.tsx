import axios from 'axios'
import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import type { Student } from '../types/StudentTypes';

const fetchStudents = async () : Promise<Student[]> => {
    const result = await axios.get<Student[]>('https://69af95a2c63dd197feb98c79.mockapi.io/api/v1/students');
    return result.data;
}

const useGetStudents = () : UseQueryResult<Student[]> => {
    const query = useQuery({
        queryKey: ['students'],
        queryFn: fetchStudents,
        staleTime: 1000 * 10
    });

    return query;
}

export default useGetStudents
