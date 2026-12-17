pm.test('Email field exists (any value)', function () {
    const responseBody = pm.response.json();
    pm.expect(responseBody).to.have.property('email');
});
