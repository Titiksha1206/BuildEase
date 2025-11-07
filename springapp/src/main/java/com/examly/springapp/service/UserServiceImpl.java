
package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
// import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.examly.springapp.config.JwtUtils;
import com.examly.springapp.config.UserPrinciple;
import com.examly.springapp.exceptions.UsernameAlreadyExistsException;
import com.examly.springapp.model.LoginDTO;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo;

import jakarta.persistence.EntityNotFoundException;

@Service
public class UserServiceImpl implements UserService {
    private UserRepo userRepo;
    JwtUtils jwtUtils;
    PasswordEncoder passwordEncoder;
    AuthenticationManager authenticationManager;

    public UserServiceImpl(UserRepo userRepo, JwtUtils jwtUtils, PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager) {
        this.userRepo = userRepo;
        this.jwtUtils = jwtUtils;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
    }

    @Override
    public User createUser(User user) {
        User existUser = userRepo.findByUsername(user.getUsername());
        if (existUser != null) {
            throw new UsernameAlreadyExistsException("Username already exists");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user = userRepo.save(user);
        return user;

    }

   

    @Override
    public UserDetails loadUserByUsername(String userName) {
        User user = userRepo.findByUsername(userName);
        return new UserPrinciple(user);
    }

    @Override
    public List<User> findAllUsers() {
        return userRepo.findAll();
    }

    @Override
    public LoginDTO loginUser(User user) {
        User dbUser = userRepo.findByEmail(user.getEmail());
        if (dbUser == null) {
            throw new EntityNotFoundException("User with email "+user.getEmail()+" not found!");
        }

        try{
            authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(dbUser.getUsername(), user.getPassword()));
        }
        catch (AuthenticationException ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username (or) password", ex);
        }
        
        UserDetails userDetails = new UserPrinciple(dbUser);
        String token = jwtUtils.generateToken(userDetails);    
        return new LoginDTO(
            token,
            dbUser.getUsername(),
            dbUser.getUserRole(),
            dbUser.getUserId());
    }

    @Override
    public User getById(int id) {
        long lid = id;
        return userRepo.findById(lid).orElse(null);
    }

    @Override
    public void deleteUser(int id) {
        long ind = id;
        userRepo.deleteById(ind);
    }

    @Override
    public boolean validateUserByUsername(String username, String password) {
        return userRepo.findByUsernameAndPassword(username, password).isPresent();

    }

    @Override
    public void updateUser(User user) {
        if (userRepo.existsById(user.getUserId())) {
            userRepo.save(user);
        }
    }

    @Override
    public Optional<User> getUserByName(String name) {
        User user = userRepo.findByUsername(name);
        return Optional.ofNullable(user);
    }

}
