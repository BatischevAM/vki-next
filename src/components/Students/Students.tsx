'use client';

import useStudents from '@/hooks/useStudents';
import styles from './Students.module.scss';
import StudentInterface from '@/types/StudentInterface';

const Students = (): React.ReactElement => {
  const { students } = useStudents();

  debugger

  return (
    <div className={styles.students}>
      {students.map((student: StudentInterface) => (
        <h2 key={student.id}>
          {student.first_name}-{student.last_name}
        </h2>
      ))}
    </div>
  );
};

export default Students;
