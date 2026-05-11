package mk.ukim.finki.emc.service;

import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.config.JwtService;
import mk.ukim.finki.emc.dto.auth.AuthResponse;
import mk.ukim.finki.emc.dto.auth.LoginRequest;
import mk.ukim.finki.emc.dto.auth.RegisterRequest;
import mk.ukim.finki.emc.model.User;
import mk.ukim.finki.emc.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        User user = new User(
                null,
                request.getUsername(),
                passwordEncoder.encode(request.getPassword()),
                request.getRole()
        );
        userRepository.save(user);
        return new AuthResponse(jwtService.generateToken(user));
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow();
        return new AuthResponse(jwtService.generateToken(user));
    }
}
