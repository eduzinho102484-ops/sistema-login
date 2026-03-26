package com.site.haaaaaaaa.repository;

import com.site.haaaaaaaa.model.usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface usuariorepository extends JpaRepository<usuario, Long> {

    // usado no login
    Optional<usuario> findByEmailAndSenha(String email, String senha);

    // usado para verificar se o email já existe
    Optional<usuario> findByEmail(String email);
}