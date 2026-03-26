package com.site.haaaaaaaa.controller;

import com.site.haaaaaaaa.model.usuario;
import com.site.haaaaaaaa.service.usuarioservice;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/usuarios")
public class usuariocontroller {

    @Autowired
    private usuarioservice service;

    @PostMapping
    public Object criar(@RequestBody usuario usuario){

        if(service.existeEmail(usuario.getEmail())){
            return "Email já cadastrado";
        }

        return service.criar(usuario);
    }

    @GetMapping
    public List<usuario> listar(){
        return service.listar();
    }

    @GetMapping("/{id}")
    public Optional<usuario> buscar(@PathVariable Long id){
        return service.buscar(id);
    }

    @PutMapping("/{id}")
    public usuario atualizar(@PathVariable Long id, @RequestBody usuario usuario){
        return service.atualizar(id, usuario);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id){
        service.deletar(id);
    }

    @PostMapping("/login")
    public String login(@RequestBody usuario usuario){

        boolean login = service.login(usuario.getEmail(), usuario.getSenha());

        if(login){
            return "Login realizado";
        }

        return "Email ou senha incorretos";
    }

}