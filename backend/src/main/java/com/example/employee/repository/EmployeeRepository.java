package com.example.employee.repository;

import com.example.employee.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    @Query("select e from Employee e where lower(e.firstName) like lower(concat('%', :term, '%')) " +
           "or lower(e.lastName) like lower(concat('%', :term, '%')) " +
           "or lower(e.email) like lower(concat('%', :term, '%')) " +
           "or lower(e.department) like lower(concat('%', :term, '%'))")
    List<Employee> search(@Param("term") String term);
}
