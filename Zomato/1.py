def is_palindrome_math(n):
    if n < 0:
        return False
    original = n
    reversed_num = 0
    while n != 0:
        remainder = n % 10
        reversed_num = reversed_num * 10 + remainder
        n //= 10
    return original == reversed_num

# Example usage:
print(is_palindrome_math(23322332))  # Output: True
