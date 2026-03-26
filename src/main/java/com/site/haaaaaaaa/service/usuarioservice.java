package com.site.haaaaaaaa.service;

import com.site.haaaaaaaa.model.usuario;
import com.site.haaaaaaaa.repository.usuariorepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class usuarioservice {

    @Autowired
    private usuariorepository repository;

    public usuario criar(usuario usuario) {
        return repository.save(usuario);
    }

    public List<usuario> listar() {
        return repository.findAll();
    }

    public Optional<usuario> buscar(Long id) {
        return repository.findById(id);
    }

    public usuario atualizar(Long id, usuario usuario) {
        usuario.setId(id);
        return repository.save(usuario);
    }

    public boolean existeEmail(String email) {
        return repository.findByEmail(email).isPresent();
    }


    public void deletar(Long id){
        repository.deleteById(id);
    }

    public boolean login(String email, String senha){
        Optional<usuario> u = repository.findByEmailAndSenha(email, senha);
        return u.isPresent();
    }

}